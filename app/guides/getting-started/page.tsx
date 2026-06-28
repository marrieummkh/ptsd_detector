"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function GettingStartedGuide() {
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null)

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onAuthClick={handleAuthClick} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <a href="/guides" className="text-teal-600 hover:text-teal-700 mb-4 inline-block">
            ← Back to Guides
          </a>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Getting Started with PTSD DETECTOR</h1>
          <p className="text-lg text-gray-600">
            Learn the basics of creating an account and taking your first assessment
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Step 1: Create Your Account</h2>
          <p className="text-gray-600 mb-4">
            Begin by signing up for a free PTSD DETECTOR account. Click the "Sign Up" button in the top right corner and
            provide your email address and password. Make sure to use a secure password with at least 8 characters.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Step 2: Start Your First Assessment</h2>
          <p className="text-gray-600 mb-4">
            Navigate to the Assessment section and click "Start New Assessment". You'll complete two parts:
          </p>
          <ol className="list-decimal list-inside text-gray-600 space-y-2 mb-4 ml-4">
            <li><strong>PCL-5 Questionnaire:</strong> Answer 20 questions about PTSD symptoms (rated 0-4)</li>
            <li><strong>Free-Text Narrative:</strong> Share your thoughts, experiences, or personal reflections</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Step 3: Submit & Receive Results</h2>
          <p className="text-gray-600 mb-4">
            After completing both parts, submit your assessment. Our system will:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4 ml-4">
            <li>Calculate your PCL-5 total score (0-80)</li>
            <li>Analyze your narrative using AI</li>
            <li>Generate a comprehensive risk score (0-100) combining both assessments</li>
            <li>Provide personalized mental health resources</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Step 4: Review & Track Progress</h2>
          <p className="text-gray-600 mb-4">
            View your detailed results including PCL-5 breakdown, risk level, and recommended resources. Access your
            Dashboard to see all past assessments and track your progress over time.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Helpful Tips</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Answer PCL-5 questions honestly based on your experiences in the past month</li>
            <li>Be detailed in your narrative - the more context you provide, the better the analysis</li>
            <li>Review your dashboard regularly to track changes in your scores over time</li>
            <li>Remember: Scores are indicators, not diagnoses - always consult a mental health professional</li>
          </ul>
        </div>
      </main>

      <Footer />
      {authMode && (
        <AuthModal
          isOpen={true}
          onClose={() => setAuthMode(null)}
          initialMode={authMode}
        />
      )}
    </div>
  )
}
