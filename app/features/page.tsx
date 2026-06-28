"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function FeaturesPage() {
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null)

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onAuthClick={handleAuthClick} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="border-b border-gray-100 pb-8 mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Our <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">System Features</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Explore the advanced features, hybrid calculations, and secure protocols that make PTSD DETECTOR a leading diagnostic tool.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Feature 1 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">PCL-5 Questionnaire System</h3>
            <p className="text-gray-700">
              Complete the standardized PTSD Checklist for DSM-5 with 20 questions covering all PTSD symptom clusters.
              Your responses are encrypted and handled with military-grade security protocols for complete privacy.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">AI Narrative Analysis</h3>
            <p className="text-gray-700">
              Share your personal experience in a free-text narrative. Our advanced Natural Language Processing (NLP) AI analyzes your text independently from the questionnaire to extract subtle emotional trauma indicators and linguistic markers.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Hybrid Risk Assessment</h3>
            <p className="text-gray-700">
              Our advanced AI model evaluates your PCL-5 clinical scores and analyzes the emotional depth of your narrative simultaneously
              to generate a comprehensive Risk Score (0-100). This dual-method pipeline ensures both clinical validity and contextual
              understanding.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Resource Delivery System</h3>
            <p className="text-gray-700">
              Provides tailored mental health support options based on assessment results. Connect users with
              appropriate resources and support services.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Continuous Monitoring & Progress Tracking</h3>
            <p className="text-gray-700">
              Stores, tracks, and visualizes historical risk trends using interactive charts. Monitor progress over time
              with detailed analytics and insights.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">User Dashboard</h3>
            <p className="text-gray-700">
              The main interface built with React.js for seamless user experience. Intuitive controls designed for both
              professionals and end-users.
            </p>
          </div>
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
