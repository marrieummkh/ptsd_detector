"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Brain, BarChart3, Zap, TrendingUp, LayoutDashboard, Lock } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"

const moduleDetails = [
  {
    id: 0,
    title: "Secure Text Ingestion",
    description:
      "Securely input your personal data with encrypted protection to ensure your information stays private.",
    fullDescription:
      "Securely share your thoughts and responses. Your input is protected with military-grade encryption and handled with complete privacy.",
    features: [],
    inputPlaceholder: "Share your thoughts, experiences, or responses to assessment questions...",
    icon: Lock,
  },
  {
    id: 1,
    title: "Linguistic Analysis",
    description: "Advanced analysis of your input to identify patterns and markers relevant to your assessment.",
    fullDescription:
      "This stage analyzes your input to identify relevant patterns and linguistic markers that contribute to your assessment.",
    features: [],
    inputPlaceholder: "Analysis will be performed on your initial input...",
    icon: Brain,
    showResults: true,
    isDependent: true,
  },
  {
    id: 2,
    title: "Risk Assessment",
    description: "Comprehensive evaluation based on detailed analysis to generate your personalized risk score.",
    fullDescription: "Based on the analysis, this stage generates a comprehensive assessment of your risk level.",
    features: [],
    inputPlaceholder: "Risk assessment will be calculated from your initial input...",
    icon: BarChart3,
    showResults: true,
    isDependent: true,
  },
  {
    id: 3,
    title: "Resource Delivery",
    description: "Tailored recommendations and support options personalized to your assessment results.",
    fullDescription:
      "Receive personalized recommendations for mental health resources and support options tailored to your needs.",
    features: [],
    inputPlaceholder: "Resources will be recommended based on your initial input...",
    icon: Zap,
    showResults: true,
    isDependent: true,
  },
  {
    id: 4,
    title: "Continuous Monitoring",
    description: "Track and visualize your progress over time to monitor your mental health journey.",
    fullDescription: "Track your assessments over time and monitor your progress with historical trend visualization.",
    features: [],
    inputPlaceholder: "Your progress will be tracked based on your submissions...",
    icon: TrendingUp,
    showResults: true,
    isDependent: true,
  },
  {
    id: 5,
    title: "User Dashboard",
    description: "Your complete assessment hub with all insights, progress, and recommendations in one place.",
    fullDescription:
      "Your personal dashboard provides a complete overview of all your assessments, insights, and progress.",
    features: [],
    inputPlaceholder: "Your dashboard view...",
    icon: LayoutDashboard,
    showResults: true,
    isDependent: true,
  },
]

export default function ModulePage() {
  const params = useParams()
  const router = useRouter()
  const moduleId = Number.parseInt(params.id as string)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")
  const [userInput, setUserInput] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [module1Text, setModule1Text] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [riskScore, setRiskScore] = useState<string | null>(null)
  const [analysisError, setAnalysisError] = useState<string | null>(null)

  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail")
    const authToken = localStorage.getItem("authToken")

    if (!userEmail || !authToken) {
      setShowAuthModal(true)
      setIsLoading(false)
      return
    }

    setIsAuthenticated(true)
    setIsLoading(false)

    // Redirect old module pages to new assessment flow
    // Module 0 (Text Ingestion) -> New Assessment
    if (moduleId === 0) {
      router.push("/assessment/new")
      return
    }
    
    // Module 5 (Dashboard) -> Dashboard page
    if (moduleId === 5) {
      router.push("/dashboard")
      return
    }

    // Other modules (1-4) should redirect to new assessment or dashboard
    // Check if user has completed an assessment
    const history = JSON.parse(localStorage.getItem("assessmentHistory") || "[]")
    if (history.length > 0) {
      // If they have assessments, redirect to latest results or dashboard
      router.push("/dashboard")
    } else {
      // If no assessments, redirect to new assessment
      router.push("/assessment/new")
    }
  }, [moduleId, router])

  const module = moduleDetails[moduleId] || moduleDetails[0]
  const IconComponent = module.icon

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
    setShowAuthModal(false)
  }

  const handleCloseAuthModal = () => {
    if (!isAuthenticated) {
      router.push("/assessment")
    } else {
      setShowAuthModal(false)
    }
  }

  // Function to call AI server for risk analysis
  const handleAnalyze = async (userText: string) => {
    try {
      setIsProcessing(true)
      setAnalysisError(null)
      
      // Option 1: Using Next.js API route (Recommended)
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ narrative: userText }),
      })

      // Option 2: Direct call to AI server (uncomment if you prefer)
      // const response = await fetch('http://127.0.0.1:5000/predict_risk', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ narrative: userText }),
      // })

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`)
      }

      const data = await response.json()
      console.log("AI Result:", data.risk) // "High Risk" or "Low Risk"
      
      setRiskScore(data.risk)
      
      // Store the risk score for later use
      localStorage.setItem('riskScore', data.risk)
      
      return data
    } catch (error) {
      console.error('Error analyzing text:', error)
      setAnalysisError(error instanceof Error ? error.message : 'Failed to analyze text')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmitModule = async () => {
    if (moduleId === 0) {
      if (!userInput.trim()) {
        alert("Please enter some text before submitting.")
        return
      }
      localStorage.setItem("module1Text", userInput)
      setHasSubmitted(true)
      const submissions = JSON.parse(localStorage.getItem("moduleSubmissions") || "{}")
      submissions[moduleId] = {
        input: userInput,
        timestamp: new Date().toISOString(),
        moduleTitle: module.title,
      }
      localStorage.setItem("moduleSubmissions", JSON.stringify(submissions))
    } else if (moduleId === 2) {
      // Module 2: Risk Assessment - Call AI analysis
      if (!module1Text.trim()) {
        alert("Please start with the first step to provide initial text input.")
        return
      }
      try {
        const analysisResult = await handleAnalyze(module1Text)
        setHasSubmitted(true)
        const submissions = JSON.parse(localStorage.getItem("moduleSubmissions") || "{}")
        submissions[moduleId] = {
          processedFrom: module1Text.substring(0, 100) + "...",
          timestamp: new Date().toISOString(),
          moduleTitle: module.title,
          riskScore: analysisResult?.risk || riskScore,
        }
        localStorage.setItem("moduleSubmissions", JSON.stringify(submissions))
      } catch (error) {
        // Error is already handled in handleAnalyze
        console.error('Failed to process assessment:', error)
      }
    } else {
      // Other modules
      if (!module1Text.trim()) {
        alert("Please start with the first step to provide initial text input.")
        return
      }
      setIsProcessing(true)
      setTimeout(() => {
        setHasSubmitted(true)
        setIsProcessing(false)
        const submissions = JSON.parse(localStorage.getItem("moduleSubmissions") || "{}")
        submissions[moduleId] = {
          processedFrom: module1Text.substring(0, 100) + "...",
          timestamp: new Date().toISOString(),
          moduleTitle: module.title,
        }
        localStorage.setItem("moduleSubmissions", JSON.stringify(submissions))
      }, 2000)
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Assessment
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-teal-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">{module.title}</h1>
            </div>
            <p className="text-xl text-gray-600">{module.fullDescription}</p>
            {module.isDependent && module1Text && (
              <div className="mt-4 p-3 bg-teal-50 border border-teal-200 rounded-lg text-teal-800 text-sm">
                ℹ️ This section will automatically process the text you provided in the first step.
              </div>
            )}
            {module.isDependent && !module1Text && (
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
                ⚠️ Please complete the first step to provide initial text input.
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{module.id === 0 ? "Your Input" : "Step Details"}</h2>
            {moduleId === 0 ? (
              <>
                <textarea
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder={module.inputPlaceholder}
                  disabled={hasSubmitted}
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
                <div className="flex gap-4 mt-6">
                  {!hasSubmitted ? (
                    <>
                      <button
                        onClick={handleSubmitModule}
                        className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                      >
                        Start
                      </button>
                      <button
                        onClick={() => setUserInput("")}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
                      >
                        Clear
                      </button>
                    </>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Text from first step:</strong>
                  </p>
                  <p className="text-gray-700 leading-relaxed">{module1Text || "No text provided"}</p>
                </div>
                
                {moduleId === 2 && (
                  <div className="mt-6">
                    {!hasSubmitted && (
                      <button
                        onClick={handleSubmitModule}
                        disabled={isProcessing}
                        className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-teal-300 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                      >
                        {isProcessing ? "Analyzing..." : "Calculate Risk Score"}
                      </button>
                    )}
                    
                    {isProcessing && (
                      <div className="mt-4 text-center">
                        <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-500 rounded-full animate-spin mx-auto mb-2"></div>
                        <p className="text-sm text-gray-600">Analyzing your text with AI...</p>
                      </div>
                    )}
                    
                    {hasSubmitted && riskScore && (
                      <div className="mt-4 p-4 bg-teal-50 border border-teal-200 rounded-lg">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Risk Assessment Result:</p>
                        <p className="text-lg font-bold text-teal-700">{riskScore}</p>
                      </div>
                    )}
                    
                    {analysisError && (
                      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm font-semibold text-red-700 mb-1">Error:</p>
                        <p className="text-sm text-red-600">{analysisError}</p>
                      </div>
                    )}
                  </div>
                )}
                
                {moduleId !== 2 && (
                <p className="text-sm text-gray-500 mt-4">This step will process your input when integrated.</p>
                )}
              </>
            )}
          </div>

          {hasSubmitted && moduleId === 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Next Steps</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {moduleDetails.slice(1, 6).map((nextModule, index) => {
                  const NextIcon = nextModule.icon
                  return (
                    <Link
                      key={index + 1}
                      href={`/assessment/module/${index + 1}`}
                      className="group bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                          <NextIcon className="w-6 h-6 text-teal-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1 group-hover:text-teal-600 transition-colors">
                            {nextModule.title}
                          </h3>
                          <p className="text-sm text-gray-600">{nextModule.description}</p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
            <p className="text-lg mb-6">Contact our support team or visit our resources page for more information.</p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-teal-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Get Support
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
