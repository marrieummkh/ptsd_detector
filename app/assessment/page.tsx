"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Lock, Brain, BarChart3, Zap, TrendingUp, LayoutDashboard } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"

export default function AssessmentPage() {
  const router = useRouter()
  const { loading: authLoading, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        setShowAuthModal(true)
      }
      setIsLoading(false)
    }
  }, [authLoading, isAuthenticated])

  const modules = [
    {
      icon: Lock,
      title: "Secure Text Ingestion",
      description: "Submit your narrative text securely and privately.",
      color: "bg-blue-500",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Advanced AI analyzes your text for PTSD markers.",
      color: "bg-purple-500",
    },
    {
      icon: BarChart3,
      title: "Risk Assessment",
      description: "Receive a comprehensive risk score based on your input.",
      color: "bg-orange-500",
    },
    {
      icon: Zap,
      title: "Resource Delivery",
      description: "Get curated mental health resources based on your results.",
      color: "bg-green-500",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your progress over time with detailed analytics.",
      color: "bg-teal-500",
    },
    {
      icon: LayoutDashboard,
      title: "Dashboard",
      description: "View your assessment history and insights.",
      color: "bg-indigo-500",
    },
  ]

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
  }

  const handleCloseAuthModal = () => {
    if (!isAuthenticated) {
      router.push("/")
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

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header onAuthClick={handleAuthClick} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-6 font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="border-b border-gray-100 pb-8 mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Assessment <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Modules</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              Complete the clinical assessment process step-by-step to obtain your objective hybrid risk evaluations.
            </p>
          </div>

          {/* New Assessment CTA */}
          <div className="mb-8 p-6 bg-teal-50 border border-teal-200 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Start New Assessment</h2>
            <p className="text-gray-700 mb-4">
              Complete the PCL-5 questionnaire and provide a narrative to receive your comprehensive risk assessment.
            </p>
            <Link href="/assessment/new">
              <Button className="bg-teal-500 hover:bg-teal-600 text-white" size="lg">
                Start Assessment
              </Button>
            </Link>
          </div>

          {/* Info Cards */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessment Process Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module, index) => {
                const IconComponent = module.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className={`${module.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{module.title}</h3>
                    <p className="text-gray-600">{module.description}</p>
                  </div>
                )
              })}
            </div>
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
