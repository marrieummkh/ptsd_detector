"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Calendar, FileText, TrendingUp, ArrowRight, Plus, Minus } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { fetchUserAssessments } from "@/lib/data-store"
import { useAuth } from "@/hooks/use-auth"

interface AssessmentHistory {
  id: string
  pcl5Scores: { [key: number]: number }
  pcl5TotalScore: number
  narrative: string
  riskScore: string | number
  riskLevel?: string
  pcl5RiskScore?: number
  aiRiskScore?: number
  narrativeAnalysis?: any
  aiAnalysisDetails?: any
  date: string
  userId: string | null
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading: authLoading, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")
  const [assessments, setAssessments] = useState<AssessmentHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setShowAuthModal(true)
      setIsLoading(false)
      return
    }

    if (user && isAuthenticated) {
      loadHistory()
      setIsLoading(false)
    }
  }, [authLoading, isAuthenticated, user])

  const loadHistory = async () => {
    if (!user || !user.uid) {
      setAssessments([])
      return
    }

    try {
      // Fetch assessments from Firestore
      const firestoreAssessments = await fetchUserAssessments(user.uid)
      setAssessments(firestoreAssessments)
    } catch (error) {
      console.error("Failed to load assessment history:", error)
      setAssessments([])
    }
  }

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleAuthSuccess = async () => {
    setShowAuthModal(false)
    if (user) {
      await loadHistory()
    }
  }

  const handleCloseAuthModal = () => {
    if (!isAuthenticated) {
      router.push("/")
    } else {
      setShowAuthModal(false)
    }
  }

  const getRiskScoreColor = (riskScore: string | number, riskLevel?: string) => {
    // If we have a numeric score, use that
    if (typeof riskScore === "number") {
      if (riskScore >= 70) return "text-red-700 bg-red-50 border-red-200"
      if (riskScore >= 40) return "text-amber-700 bg-amber-50 border-amber-200"
      return "text-green-700 bg-green-50 border-green-200"
    }

    // If we have riskLevel string, use that
    if (riskLevel) {
      const lower = riskLevel.toLowerCase()
      if (lower.includes("high")) return "text-red-700 bg-red-50 border-red-200"
      if (lower.includes("moderate") || lower.includes("medium")) return "text-amber-700 bg-amber-50 border-amber-200"
      if (lower.includes("low")) return "text-green-700 bg-green-50 border-green-200"
    }

    // Fallback: check if riskScore is a string
    if (typeof riskScore === "string") {
      const lower = riskScore.toLowerCase()
      if (lower.includes("high")) return "text-red-700 bg-red-50 border-red-200"
      if (lower.includes("moderate") || lower.includes("medium")) return "text-amber-700 bg-amber-50 border-amber-200"
      if (lower.includes("low")) return "text-green-700 bg-green-50 border-green-200"
    }

    return "text-gray-700 bg-gray-50 border-gray-200"
  }

  const getDisplayRiskScore = (assessment: AssessmentHistory) => {
    // Prefer numeric score if available
    if (typeof assessment.riskScore === "number") {
      return assessment.riskScore
    }
    // Otherwise use riskLevel or riskScore string
    return assessment.riskLevel || assessment.riskScore || "Unknown"
  }

  const getDisplayRiskLevel = (assessment: AssessmentHistory) => {
    // If we have numeric score, calculate level
    if (typeof assessment.riskScore === "number") {
      if (assessment.riskScore >= 70) return "High Risk"
      if (assessment.riskScore >= 40) return "Moderate Risk"
      return "Low Risk"
    }
    // Otherwise use stored riskLevel or riskScore
    return assessment.riskLevel || assessment.riskScore || "Unknown"
  }

  const calculateAverageScore = () => {
    if (assessments.length === 0) return null
    // Calculate average of riskScore instead of pcl5TotalScore
    const scores = assessments
      .map((a) => typeof a.riskScore === 'number' ? a.riskScore : parseInt(a.riskScore as string, 10))
      .filter((score) => !isNaN(score))

    if (scores.length === 0) return null;
    return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
  }

  const getTrend = () => {
    if (assessments.length < 2) return null

    // 1. Get chronological history
    // We take up to the last 10 assessments to capture the recent trajectory
    // Dynamic: it uses whatever is available up to 10.
    const recentAssessments = assessments.slice(0, 10).reverse()
    const scores = recentAssessments.map(a => a.pcl5TotalScore)

    const latestScore = scores[scores.length - 1]
    const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length

    // 2. CHECK LOW RISK STABILITY
    // If the latest score is safe (< 35) AND the average of recent history is safe (< 35),
    // we consider the user stable. This overrides minor mathematical upticks.
    if (latestScore < 35 && averageScore < 35) {
      return "stable"
    }

    // 3. CALCULATE LINEAR REGRESSION SLOPE
    // Formula for slope (m):
    // m = (N * Σ(xy) - Σx * Σy) / (N * Σ(x^2) - (Σx)^2)
    // x = time index (0, 1, 2...), y = score
    const n = scores.length
    let sumX = 0
    let sumY = 0
    let sumXY = 0
    let sumXX = 0

    for (let i = 0; i < n; i++) {
      const x = i
      const y = scores[i]
      sumX += x
      sumY += y
      sumXY += (x * y)
      sumXX += (x * x)
    }

    const denominator = (n * sumXX - sumX * sumX)
    if (denominator === 0) return "stable" // Should not happen with distinct indices

    const slope = (n * sumXY - sumX * sumY) / denominator

    // 4. DETERMINE TREND BASED ON SLOPE
    // Slope represents "Points change per assessment"
    // e.g., slope of 2 means adding ~2 points every time (Worsening)
    // slope of -2 means dropping ~2 points every time (Improving)

    // Thresholds:
    // Slope > 0.5: Distinct upward trend
    // Slope < -0.5: Distinct downward trend
    // Between -0.5 and 0.5: Stable/Flat

    if (slope > 0.5) return "increasing"
    if (slope < -0.5) return "decreasing"
    return "stable"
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

  const averageScore = calculateAverageScore()
  const trend = getTrend()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header onAuthClick={handleAuthClick} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Assessment Dashboard</h1>
              <p className="text-lg text-gray-600">View your assessment history and track your progress</p>
            </div>
            <Link href="/assessment/new">
              <Button className="bg-teal-500 hover:bg-teal-600 text-white flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Assessment
              </Button>
            </Link>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">Total Assessments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{assessments.length}</div>
                <p className="text-sm text-gray-600 mt-2">Completed assessments</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">Average Risk Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">
                  {averageScore !== null ? `${averageScore} / 100` : "N/A"}
                </div>
                <p className="text-sm text-gray-600 mt-2">Across all assessments</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  {trend && (
                    <>
                      {trend === "stable" ? (
                        <ArrowRight className="w-6 h-6 text-gray-600" />
                      ) : (
                        <TrendingUp
                          className={`w-6 h-6 ${trend === "decreasing"
                            ? "text-green-600 rotate-180" // Point down/flat for good news
                            : "text-red-600" // Point up for bad news (increasing risk)
                            }`}
                        />
                      )}

                      <div className="text-2xl font-bold text-gray-900 capitalize">{trend}</div>
                    </>
                  )}
                  {!trend && <div className="text-2xl font-bold text-gray-400">N/A</div>}
                </div>
                <p className="text-sm text-gray-600 mt-2">Recent score changes</p>
              </CardContent>
            </Card>
          </div>

          {/* Assessment History */}
          <Card>
            <CardHeader>
              <CardTitle>Assessment History</CardTitle>
              <CardDescription>
                View details of your past assessments and track your progress over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              {assessments.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No assessments yet</h3>
                  <p className="text-gray-600 mb-6">Start your first assessment to track your progress</p>
                  <Link href="/assessment/new">
                    <Button className="bg-teal-500 hover:bg-teal-600 text-white">
                      Start New Assessment
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {assessments.map((assessment) => (
                    <Link
                      key={assessment.id}
                      href={`/assessment/results/${encodeURIComponent(assessment.id)}`}
                      className="block"
                    >
                      <div className="p-6 border border-gray-200 rounded-lg hover:border-teal-300 hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <Calendar className="w-5 h-5 text-gray-400" />
                              <span className="text-sm font-medium text-gray-900">
                                {format(new Date(assessment.date), "MMMM dd, yyyy 'at' h:mm a")}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-600 mb-1">PCL-5 Score</p>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-lg font-bold text-gray-900">
                                    {assessment.pcl5TotalScore}
                                  </span>
                                  <span className="text-xs text-gray-500 font-medium">
                                    (Threshold: 31)
                                  </span>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-600 mb-1">Final Risk</p>
                                <div className="flex flex-col gap-1">
                                  <span
                                    className={`inline-block px-3 py-1 rounded-full text-sm w-fit font-semibold border ${getRiskScoreColor(assessment.riskScore, assessment.riskLevel)}`}
                                  >
                                    {getDisplayRiskLevel(assessment)}
                                  </span>
                                  {typeof assessment.riskScore === "number" && (
                                    <span className="text-xs text-gray-500 font-medium">
                                      Hybrid Score: {assessment.riskScore}/100
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-600 mb-1">Narrative Insight</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {assessment.narrative.length} characters analyzed
                                </p>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 ml-4 flex-shrink-0" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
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

