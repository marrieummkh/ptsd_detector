"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, FileText, TrendingUp, Calendar, AlertCircle, CheckCircle2, XCircle, Brain, Shield, Heart, Zap } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import ResourcesList from "@/components/resources-list"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/hooks/use-auth"
import { fetchAssessmentById } from "@/lib/data-store"

interface PTSDMarkers {
  reexperiencing: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  avoidance: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  negativeAlterations: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  hyperarousal: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  emotionalMarkers: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  summary: string
}

interface AssessmentData {
  id: string
  pcl5Scores: { [key: number]: number }
  pcl5TotalScore: number
  narrative: string
  riskScore: string | number
  riskLevel?: string
  pcl5RiskScore?: number
  aiRiskScore?: number
  narrativeAnalysis?: PTSDMarkers | null
  aiAnalysisDetails?: any
  date: string
  userId: string
}

export default function ResultsPage() {
  const params = useParams()
  const router = useRouter()
  const assessmentId = params.id as string
  const { user, loading: authLoading, isAuthenticated } = useAuth()

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")
  const [isLoading, setIsLoading] = useState(true)
  const [assessment, setAssessment] = useState<AssessmentData | null>(null)
  const [userRegion, setUserRegion] = useState<string>("Global")

  useEffect(() => {
    if (authLoading) return

    if (!isAuthenticated || !user) {
      setShowAuthModal(true)
      setIsLoading(false)
      return
    }

    loadAssessment()
  }, [assessmentId, authLoading, isAuthenticated, user])

  const loadAssessment = async () => {
    if (!user || !user.uid) {
      setIsLoading(false)
      return
    }

    try {
      // Decode the assessment ID from URL
      let assessmentToFetch = assessmentId ? decodeURIComponent(assessmentId) : null

      // If assessmentId is missing, fetch user's latest assessment
      if (!assessmentToFetch || assessmentToFetch === "undefined" || assessmentToFetch === "null") {
        // Fetch latest assessment as fallback
        const { fetchUserAssessments } = await import("@/lib/data-store")
        const assessments = await fetchUserAssessments(user.uid)
        if (assessments.length > 0) {
          assessmentToFetch = assessments[0].id
        } else {
          setIsLoading(false)
          return
        }
      }

      const foundAssessment = await fetchAssessmentById(assessmentToFetch, user.uid)
      let resolvedAssessment = foundAssessment
      
      if (!resolvedAssessment) {
        // If still not found, try to get latest assessment
        const { fetchUserAssessments } = await import("@/lib/data-store")
        const assessments = await fetchUserAssessments(user.uid)
        if (assessments.length > 0) {
          resolvedAssessment = assessments[0] as AssessmentData
        }
      }

      if (resolvedAssessment) {
        setAssessment(resolvedAssessment as AssessmentData)
        
        // Fetch user profile to get their country/region
        try {
          const { fetchUserProfile } = await import("@/lib/data-store")
          const profile = await fetchUserProfile(user.uid)
          if (profile && profile.country) {
            setUserRegion(profile.country)
          }
        } catch (profileError) {
          console.warn("Failed to load user profile region:", profileError)
        }
      }
    } catch (error) {
      console.error("Failed to load assessment:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
    if (user) {
      loadAssessment()
    }
  }

  const handleCloseAuthModal = () => {
    if (!isAuthenticated) {
      router.push("/")
    } else {
      setShowAuthModal(false)
    }
  }

  const getRiskScoreColor = (riskScore: string | number) => {
    if (typeof riskScore === "number") {
      if (riskScore >= 70) return "text-red-700 bg-red-50 border-red-300"
      if (riskScore >= 40) return "text-amber-700 bg-amber-50 border-amber-300"
      return "text-green-700 bg-green-50 border-green-300"
    }
    if (riskScore.toLowerCase().includes("high")) return "text-red-700 bg-red-50 border-red-300"
    if (riskScore.toLowerCase().includes("low")) return "text-green-700 bg-green-50 border-green-300"
    return "text-gray-700 bg-gray-50 border-gray-300"
  }

  const getRiskLevel = (riskScore: string | number) => {
    if (typeof riskScore === "number") {
      if (riskScore >= 70) return "High Risk"
      if (riskScore >= 40) return "Moderate Risk"
      return "Low Risk"
    }
    return riskScore.toString()
  }

  const getRiskDescription = (riskScore: string | number) => {
    if (typeof riskScore === "number") {
      if (riskScore >= 70) {
        return "Your assessment indicates a high risk level. We strongly recommend consulting with a mental health professional."
      }
      if (riskScore >= 40) {
        return "Your assessment indicates a moderate risk level. Consider speaking with a healthcare provider or mental health professional."
      }
      return "Your assessment indicates a low risk level. Continue monitoring your mental health and consider preventive resources."
    }
    if (riskScore.toLowerCase().includes("high")) {
      return "Your assessment indicates a high risk level. We strongly recommend consulting with a mental health professional."
    }
    if (riskScore.toLowerCase().includes("low")) {
      return "Your assessment indicates a low risk level. Continue monitoring your mental health and consider preventive resources."
    }
    return "Review your assessment results and consider next steps for your mental health journey."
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

  if (!assessment) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header onAuthClick={handleAuthClick} />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Assessment Not Found</CardTitle>
              <CardDescription>The requested assessment could not be found.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard">
                <Button className="w-full">Go to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const riskLevel = getRiskLevel(assessment.riskScore)
  const riskPercentage = typeof assessment.riskScore === "number" ? assessment.riskScore : 50

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header onAuthClick={handleAuthClick} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {format(new Date(assessment.date), "MMMM dd, yyyy 'at' h:mm a")}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Assessment Results</h1>
            <p className="text-lg text-gray-600">Review your assessment scores and recommended resources</p>
          </div>

          {/* Risk Score Card */}
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
              <CardDescription>Your preliminary risk score based on PCL-5 and narrative analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`p-6 rounded-lg border-2 ${getRiskScoreColor(assessment.riskScore)}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Risk Level</p>
                    <p className="text-3xl font-bold">{riskLevel}</p>
                  </div>
                  {typeof assessment.riskScore === "number" && (
                    <div className="text-right">
                      <p className="text-sm font-medium mb-2">Hybrid Risk Score</p>
                      <p className="text-3xl font-bold">{assessment.riskScore} / 100</p>
                    </div>
                  )}
                </div>
                {typeof assessment.riskScore === "number" && (
                  <div className="mt-4">
                    <Progress value={riskPercentage} className="h-3" />
                  </div>
                )}
                <p className="mt-4 text-sm">{getRiskDescription(assessment.riskScore)}</p>
              </div>
            </CardContent>
          </Card>

          {/* PCL-5 Score Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>PCL-5 Questionnaire Results</CardTitle>
              <CardDescription>Standardized PTSD Checklist score assessment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                  <div className="border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-6">
                    <p className="text-sm font-medium text-gray-600 mb-2">Your PCL-5 Score</p>
                    <p className="text-4xl font-bold text-teal-600">{assessment.pcl5TotalScore}</p>
                  </div>
                  <div className="border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-6">
                    <p className="text-sm font-medium text-gray-600 mb-2">Clinical Threshold</p>
                    <p className="text-4xl font-bold text-gray-800">31</p>
                    <p className="text-xs text-gray-500 mt-1">Scores of 31 or higher suggest probable PTSD</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">Clinical Interpretation</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${
                        assessment.pcl5TotalScore >= 31
                          ? "text-red-700 bg-red-50 border-red-200"
                          : "text-green-700 bg-green-50 border-green-200"
                      }`}
                    >
                      {assessment.pcl5TotalScore >= 31 ? "Probable PTSD" : "Below Threshold"}
                    </span>
                    <p className="text-xs text-gray-500 mt-2">
                      {assessment.pcl5TotalScore >= 31 
                        ? "Symptom severity meets clinical diagnostic criteria." 
                        : "Symptom severity is below the typical clinical threshold."}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Narrative Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Free-Text Narrative
              </CardTitle>
              <CardDescription>Your submitted narrative text</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 max-h-64 overflow-y-auto">
                <p className="text-gray-700 whitespace-pre-wrap">{assessment.narrative}</p>
              </div>
              <p className="text-xs text-gray-500 mt-2">{assessment.narrative.length} characters</p>
            </CardContent>
          </Card>

          {/* Narrative Analysis - PTSD Markers */}
          {assessment.narrativeAnalysis && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Narrative Analysis: PTSD Markers Extraction
                </CardTitle>
                <CardDescription>
                  Analysis of PTSD-related factors and markers identified in your narrative text
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Summary */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-1">Analysis Summary</h4>
                        <p className="text-sm text-blue-800">{assessment.narrativeAnalysis.summary}</p>
                      </div>
                    </div>
                  </div>

                  {/* Re-experiencing */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      {assessment.narrativeAnalysis.reexperiencing.found ? (
                        <CheckCircle2 className="w-5 h-5 text-red-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                      <h4 className="font-semibold text-gray-900">Re-experiencing Symptoms</h4>
                    </div>
                    {assessment.narrativeAnalysis.reexperiencing.found ? (
                      <div className="ml-7 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Indicators Found:</p>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {assessment.narrativeAnalysis.reexperiencing.indicators.map((indicator, idx) => (
                              <li key={idx}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                        {assessment.narrativeAnalysis.reexperiencing.examples.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Text Examples:</p>
                            <div className="flex flex-wrap gap-2">
                              {assessment.narrativeAnalysis.reexperiencing.examples.slice(0, 3).map((example, idx) => (
                                <span key={idx} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded border border-red-200">
                                  "{example}"
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="ml-7 text-sm text-gray-500">No re-experiencing markers detected in the narrative.</p>
                    )}
                  </div>

                  {/* Avoidance */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      {assessment.narrativeAnalysis.avoidance.found ? (
                        <CheckCircle2 className="w-5 h-5 text-amber-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                      <h4 className="font-semibold text-gray-900">Avoidance Symptoms</h4>
                    </div>
                    {assessment.narrativeAnalysis.avoidance.found ? (
                      <div className="ml-7 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Indicators Found:</p>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {assessment.narrativeAnalysis.avoidance.indicators.map((indicator, idx) => (
                              <li key={idx}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                        {assessment.narrativeAnalysis.avoidance.examples.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Text Examples:</p>
                            <div className="flex flex-wrap gap-2">
                              {assessment.narrativeAnalysis.avoidance.examples.slice(0, 3).map((example, idx) => (
                                <span key={idx} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded border border-amber-200">
                                  "{example}"
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="ml-7 text-sm text-gray-500">No avoidance markers detected in the narrative.</p>
                    )}
                  </div>

                  {/* Negative Alterations */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      {assessment.narrativeAnalysis.negativeAlterations.found ? (
                        <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                      <h4 className="font-semibold text-gray-900">Negative Alterations in Cognition & Mood</h4>
                    </div>
                    {assessment.narrativeAnalysis.negativeAlterations.found ? (
                      <div className="ml-7 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Indicators Found:</p>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {assessment.narrativeAnalysis.negativeAlterations.indicators.map((indicator, idx) => (
                              <li key={idx}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                        {assessment.narrativeAnalysis.negativeAlterations.examples.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Text Examples:</p>
                            <div className="flex flex-wrap gap-2">
                              {assessment.narrativeAnalysis.negativeAlterations.examples.slice(0, 3).map((example, idx) => (
                                <span key={idx} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded border border-purple-200">
                                  "{example}"
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="ml-7 text-sm text-gray-500">No negative alteration markers detected in the narrative.</p>
                    )}
                  </div>

                  {/* Hyperarousal */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      {assessment.narrativeAnalysis.hyperarousal.found ? (
                        <CheckCircle2 className="w-5 h-5 text-orange-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                      <h4 className="font-semibold text-gray-900">Hyperarousal Symptoms</h4>
                    </div>
                    {assessment.narrativeAnalysis.hyperarousal.found ? (
                      <div className="ml-7 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Indicators Found:</p>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {assessment.narrativeAnalysis.hyperarousal.indicators.map((indicator, idx) => (
                              <li key={idx}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                        {assessment.narrativeAnalysis.hyperarousal.examples.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Text Examples:</p>
                            <div className="flex flex-wrap gap-2">
                              {assessment.narrativeAnalysis.hyperarousal.examples.slice(0, 3).map((example, idx) => (
                                <span key={idx} className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded border border-orange-200">
                                  "{example}"
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="ml-7 text-sm text-gray-500">No hyperarousal markers detected in the narrative.</p>
                    )}
                  </div>

                  {/* Emotional Markers */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      {assessment.narrativeAnalysis.emotionalMarkers.found ? (
                        <CheckCircle2 className="w-5 h-5 text-pink-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                      <h4 className="font-semibold text-gray-900">Emotional Distress Markers</h4>
                    </div>
                    {assessment.narrativeAnalysis.emotionalMarkers.found ? (
                      <div className="ml-7 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Indicators Found:</p>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {assessment.narrativeAnalysis.emotionalMarkers.indicators.map((indicator, idx) => (
                              <li key={idx}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                        {assessment.narrativeAnalysis.emotionalMarkers.examples.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Text Examples:</p>
                            <div className="flex flex-wrap gap-2">
                              {assessment.narrativeAnalysis.emotionalMarkers.examples.slice(0, 3).map((example, idx) => (
                                <span key={idx} className="px-2 py-1 bg-pink-50 text-pink-700 text-xs rounded border border-pink-200">
                                  "{example}"
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="ml-7 text-sm text-gray-500">No emotional distress markers detected in the narrative.</p>
                    )}
                  </div>

                  {/* AI Analysis Details (if available) */}
                  {assessment.aiAnalysisDetails && (
                    <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-teal-900 mb-2">AI Model Analysis</h4>
                          <div className="text-sm text-teal-800">
                            {typeof assessment.aiAnalysisDetails === 'string' ? (
                              <p>{assessment.aiAnalysisDetails}</p>
                            ) : (
                              <pre className="whitespace-pre-wrap text-xs bg-white p-2 rounded border border-teal-200">
                                {JSON.stringify(assessment.aiAnalysisDetails, null, 2)}
                              </pre>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Resources Section */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Resources</CardTitle>
              <CardDescription>
                Mental health resources tailored to your assessment results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResourcesList riskScore={assessment.riskScore} userRegion={userRegion} />
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <Link href="/assessment/new" className="flex-1">
              <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                Start New Assessment
              </Button>
            </Link>
            <Link href="/dashboard" className="flex-1">
              <Button variant="outline" className="w-full">
                View All Assessments
              </Button>
            </Link>
          </div>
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

