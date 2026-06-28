"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function UnderstandingDashboardGuide() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Understanding Your Dashboard</h1>
          <p className="text-lg text-gray-600">Explore the features and metrics of your personal dashboard</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Dashboard Overview</h2>
          <p className="text-gray-600 mb-4">
            Your personal dashboard is your central hub for managing assessments and tracking your PTSD risk profile
            over time. It provides a comprehensive view of all your data in an intuitive interface.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Statistics Overview</h2>
          <p className="text-gray-600 mb-4">
            Your dashboard displays key statistics:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li><strong>Total Assessments:</strong> Number of assessments you've completed</li>
            <li><strong>Average PCL-5 Score:</strong> Your average score across all assessments (0-80)</li>
            <li><strong>Trend:</strong> Whether your scores are increasing, decreasing, or stable</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Assessment History</h2>
          <p className="text-gray-600 mb-4">
            View a complete list of all your past assessments. Each entry shows:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li><strong>Date & Time:</strong> When the assessment was completed</li>
            <li><strong>PCL-5 Total Score:</strong> Your score out of 80</li>
            <li><strong>Risk Score:</strong> Combined risk score (0-100) and risk level (Low/Moderate/High)</li>
            <li><strong>Narrative Length:</strong> Character count of your narrative text</li>
          </ul>
          <p className="text-gray-600 mb-4">
            Click on any assessment to view the full detailed report including score breakdowns and recommended resources.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Resource Recommendations</h2>
          <p className="text-gray-600 mb-4">
            Based on your risk score, the dashboard displays tailored mental health support options and resources
            recommended specifically for your situation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Dashboard Tips</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Check your dashboard regularly for updated metrics</li>
            <li>Export your data for professional consultation</li>
            <li>Adjust privacy settings as needed</li>
            <li>Use the trend analysis to identify patterns</li>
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
