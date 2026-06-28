"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, FileText, MessageSquare } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import PCL5Questionnaire, { PCL5Scores } from "@/components/pcl5-questionnaire"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { saveAssessmentRecord, incrementUserAssessmentCount } from "@/lib/data-store"
import { useAuth } from "@/hooks/use-auth"

const isValidNarrative = (text: string): { valid: boolean; error?: string } => {
  if (text.length < 100 || text.length > 5000) {
    return { valid: false, error: "Please provide a narrative between 100 and 5000 characters." }
  }

  // Check for sufficient number of words
  const words = text.trim().split(/\s+/)
  if (words.length < 5) {
    return { valid: false, error: "Please provide a meaningful narrative with sufficient words." }
  }

  // Check for excessively long continuous characters (without spaces)
  const hasExtremelyLongWord = words.some(word => word.length > 40)
  if (hasExtremelyLongWord) {
    return { valid: false, error: "Please use proper spacing. Unusually long continuous characters are not allowed." }
  }

  // Check for excessive repeating characters (e.g. 'aaaaa...')
  if (/(.)\1{10,}/.test(text)) {
    return { valid: false, error: "Narrative contains excessively repeated characters." }
  }

  // Check if text has enough alphabetical characters
  const alphabeticChars = text.match(/[a-zA-Z]/g)
  if (!alphabeticChars || alphabeticChars.length < 20) {
    return { valid: false, error: "Narrative must contain meaningful text, not just numbers or symbols." }
  }

  // Check ratio of digits to letters (prevent mostly numbers)
  const digitChars = text.match(/\d/g)
  if (digitChars && alphabeticChars && digitChars.length > alphabeticChars.length * 2) {
    return { valid: false, error: "Narrative contains too many numbers compared to text." }
  }

  return { valid: true }
}

export default function NewAssessmentPage() {
  const router = useRouter()
  const { user, loading: authLoading, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")
  const [isLoading, setIsLoading] = useState(true)

  // Assessment data
  const [activeTab, setActiveTab] = useState("pcl5")
  const [pcl5Scores, setPcl5Scores] = useState<PCL5Scores>({})
  const [pcl5TotalScore, setPcl5TotalScore] = useState<number | null>(null)
  const [narrative, setNarrative] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        setShowAuthModal(true)
      }
      setIsLoading(false)
    }
  }, [authLoading, isAuthenticated])

  const handlePCL5Complete = (scores: PCL5Scores, totalScore: number) => {
    setPcl5Scores(scores)
    setPcl5TotalScore(totalScore)
    setActiveTab("narrative")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async () => {
    if (pcl5TotalScore === null) {
      setSubmissionError("Please complete the PCL-5 questionnaire")
      return
    }

    const narrativeValidation = isValidNarrative(narrative)
    if (!narrativeValidation.valid) {
      setSubmissionError(narrativeValidation.error || "Invalid narrative provided.")
      return
    }

    setIsSubmitting(true)
    setSubmissionError(null)

    try {
      // Send to AI server for risk calculation
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pcl5Scores: pcl5Scores,
          pcl5TotalScore: pcl5TotalScore,
          narrative: narrative,
        }),
      })

      if (!response.ok) {
        let errorMessage = "Failed to calculate risk score"
        try {
          const errorData = await response.json()
          if (errorData?.error) errorMessage = errorData.error
        } catch (e) {
          // Ignore parsing error
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()

      if (!user || !user.uid) {
        throw new Error("User not authenticated")
      }

      // Prepare assessment data for Firestore
      const assessmentData = {
        id: "", // Will be set by Firestore
        pcl5Scores: pcl5Scores,
        pcl5TotalScore: pcl5TotalScore,
        narrative: narrative,
        riskScore: data.riskScore || data.risk || 0, // Final combined risk score
        riskLevel: data.risk || "Unknown", // Keep string for display
        pcl5RiskScore: data.pcl5RiskScore || 0, // Separated PCL-5 Risk Score
        aiRiskScore: data.aiRiskScore || 0, // Separated AI Narrative Risk Score
        narrativeAnalysis: data.narrativeAnalysis || null, // PTSD markers analysis
        aiAnalysisDetails: data.aiAnalysisDetails || null, // AI server analysis details
        date: new Date().toISOString(),
        userId: user.uid, // Use Firebase Auth UID
      }

      // Save to Firestore and get the document ID
      const firestoreDocId = await saveAssessmentRecord(assessmentData)

      // Increment user's totalAssessments count
      await incrementUserAssessmentCount(user.uid)

      // Redirect to results page using Firestore document ID (encode for URL safety)
      router.push(`/assessment/results/${encodeURIComponent(firestoreDocId)}`)
    } catch (error) {
      console.error("Error submitting assessment:", error)
      setSubmissionError(error instanceof Error ? error.message : "Failed to submit assessment. Please try again.")
      setIsSubmitting(false)
    }
  }

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
  }

  const handleCloseAuthModal = () => {
    if (!isAuthenticated) {
      router.push("/assessment")
    } else {
      setShowAuthModal(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-teal-200 border-t-teal-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header onAuthClick={handleAuthClick} />
        <main className="flex-1 flex items-center justify-center">
          <AuthModal
            isOpen={true}
            onClose={handleCloseAuthModal}
            initialMode={authMode}
            onSuccess={handleAuthSuccess}
          />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header onAuthClick={handleAuthClick} />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Assessment
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">New Assessment</h1>
            <p className="text-xl text-gray-600">
              Complete the PCL-5 questionnaire and provide a narrative to receive your risk assessment.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pcl5" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                PCL-5 Questionnaire
              </TabsTrigger>
              <TabsTrigger value="narrative" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Free-Text Narrative
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pcl5">
              <Card>
                <CardHeader>
                  <CardTitle>PTSD Checklist for DSM-5 (PCL-5)</CardTitle>
                  <CardDescription>
                    Please indicate how much you have been bothered by each problem in the past month.
                    Rate each item from 0 (Not at all) to 4 (Extremely).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PCL5Questionnaire onComplete={handlePCL5Complete} initialScores={pcl5Scores} />
                  {pcl5TotalScore !== null && (
                    <div className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">PCL-5 Total Score:</span>
                        <span className="text-2xl font-bold text-teal-700">{pcl5TotalScore}</span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1 border-t border-teal-100 pt-2">
                        <p>• Clinical Diagnostic Threshold: <span className="font-semibold text-teal-700">31 or higher</span></p>
                        {pcl5TotalScore >= 31 ? (
                          <p className="text-amber-700 font-medium mt-1">
                            ⚠️ Your score meets or exceeds the diagnostic threshold of 31, suggesting probable PTSD.
                          </p>
                        ) : (
                          <p className="text-teal-700 font-medium mt-1">
                            ✓ Your score is below the clinical diagnostic threshold of 31.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="narrative">
              <Card>
                <CardHeader>
                  <CardTitle>Free-Text Narrative</CardTitle>
                  <CardDescription>
                    Please share your thoughts, experiences, or responses. This narrative will be analyzed along with
                    your PCL-5 scores to provide a comprehensive risk assessment.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={narrative}
                    onChange={(e) => setNarrative(e.target.value)}
                    placeholder="Share your thoughts, experiences, or responses to assessment questions..."
                    className="min-h-[400px] resize-none"
                    maxLength={5000}
                  />
                  <div className="mt-4 text-sm text-gray-600">
                    {narrative.length}/5000 characters • Required: 100-5000 characters
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Submission Section */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Submit Assessment</CardTitle>
              <CardDescription>
                Review your responses before submitting. You can return to edit any section before submission.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">PCL-5 Questionnaire Score:</span>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      {pcl5TotalScore !== null ? pcl5TotalScore : "Not completed"}
                    </span>
                    {pcl5TotalScore !== null && (
                      <span className="text-xs text-gray-500 block">
                        (Clinical Threshold: 31)
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Narrative:</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {narrative.length >= 100 ? `${narrative.length} characters (Valid)` : `${narrative.length} characters (Too short)`}
                  </span>
                </div>

                {submissionError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700">{submissionError}</p>
                  </div>
                )}

                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting || pcl5TotalScore === null || narrative.trim().length < 100}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white"
                  size="lg"
                >
                  {isSubmitting ? "Submitting..." : "Submit Assessment & Get Risk Score"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />

      <AuthModal
        isOpen={showAuthModal}
        onClose={handleCloseAuthModal}
        initialMode={authMode}
        onSuccess={handleAuthSuccess}
      />
    </div>
  )
}

