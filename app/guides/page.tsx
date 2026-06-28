"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"
import Link from "next/link"

export default function GuidesPage() {
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null)

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onAuthClick={handleAuthClick} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">User Guides</h1>
          <p className="text-lg text-gray-600">Learn how to use PTSD DETECTOR effectively</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Guide 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Getting Started</h3>
            <p className="text-gray-600 mb-4">
              New to PTSD DETECTOR? Learn the basics of creating an account, setting up your profile, and taking your
              first assessment.
            </p>
            <Link href="/guides/getting-started" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>

          {/* Guide 2 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Taking an Assessment</h3>
            <p className="text-gray-600 mb-4">
              Step-by-step instructions on how to submit text for analysis and understand your risk assessment results.
            </p>
            <Link href="/guides/taking-assessment" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>

          {/* Guide 3 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Understanding Your Dashboard</h3>
            <p className="text-gray-600 mb-4">
              Explore your personalized dashboard, view historical trends, and track your progress over time with
              detailed analytics.
            </p>
            <Link href="/guides/understanding-dashboard" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>

          {/* Guide 4 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Risk Scores Explained</h3>
            <p className="text-gray-600 mb-4">
              Learn what your risk score means, how it's calculated, and what actions to take based on your assessment
              results.
            </p>
            <Link href="/guides/risk-scores-explained" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>

          {/* Guide 5 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Privacy & Security</h3>
            <p className="text-gray-600 mb-4">
              Understand how your data is protected, our encryption methods, and your privacy rights when using PTSD
              DETECTOR.
            </p>
            <Link href="/guides/privacy-security" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>

          {/* Guide 6 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Getting Support</h3>
            <p className="text-gray-600 mb-4">
              Contact our support team for technical assistance, account issues, or general questions about using PTSD
              DETECTOR.
            </p>
            <Link href="/guides/getting-support" className="text-teal-600 font-semibold hover:text-teal-700">
              Read Guide →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      {authMode && <AuthModal isOpen={true} initialMode={authMode} onClose={() => setAuthMode(null)} />}
    </div>
  )
}
