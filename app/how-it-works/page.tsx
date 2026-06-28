"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function HowItWorksPage() {
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null)

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onAuthClick={handleAuthClick} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h1>
          <p className="text-lg text-gray-600">Understanding the PTSD DETECTOR process</p>
        </div>

        <div className="space-y-12">
          {/* Step 1 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white font-bold text-lg">
                1
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Complete PCL-5 Questionnaire</h3>
              <p className="text-gray-700 mb-3">
                Start by completing the PTSD Checklist for DSM-5 (PCL-5), a standardized 20-question assessment. Answer
                each question on a scale of 0-4 (Not at all to Extremely) based on how much you've been bothered by each
                problem in the past month.
              </p>
              <p className="text-gray-600">
                The PCL-5 covers four symptom clusters: Re-experiencing, Avoidance, Negative Alterations, and
                Hyperarousal. Your total score ranges from 0-80, with scores of 31-33 or higher suggesting probable PTSD.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white font-bold text-lg">
                2
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Provide Free-Text Narrative</h3>
              <p className="text-gray-700 mb-3">
                Share your thoughts, experiences, or personal narrative. This free-text input allows you to express
                yourself in your own words, providing context and emotional depth that complements the structured
                PCL-5 assessment.
              </p>
              <p className="text-gray-600">
                Your narrative is encrypted and handled with complete privacy. The more detailed your submission, the more
                comprehensive our analysis will be.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white font-bold text-lg">
                3
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Hybrid Risk Calculation</h3>
              <p className="text-gray-700 mb-3">
                Our system uses a custom Hybrid-BERT-PCL5 artificial intelligence model to calculate your risk score (0-100).
                It simultaneously analyzes your structured PCL-5 symptoms alongside the emotional depth of your narrative using advanced NLP.
              </p>
              <p className="text-gray-600">
                The combined score provides a comprehensive assessment: Low Risk (0-39), Moderate Risk (40-69), or High
                Risk (70-100). This dual-method approach ensures both clinical validity and contextual understanding.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white font-bold text-lg">
                4
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">View Results & Resources</h3>
              <p className="text-gray-700 mb-3">
                Receive your comprehensive assessment results including PCL-5 score breakdown, risk level, and
                personalized mental health resources. Resources are filtered based on your risk level to provide the
                most appropriate support.
              </p>
              <p className="text-gray-600">
                Access crisis hotlines, therapy services, support groups, and educational resources tailored to your
                assessment results.
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white font-bold text-lg">
                5
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Track Progress Over Time</h3>
              <p className="text-gray-700 mb-3">
                All assessments are securely stored in your private history. View your dashboard to see assessment
                trends, track changes in your PCL-5 scores and risk levels over time, and monitor your mental health
                journey.
              </p>
              <p className="text-gray-600">
                Compare assessments, visualize progress, and identify patterns to better understand your mental health
                trajectory.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-lg border border-teal-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Why PTSD DETECTOR?</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="text-teal-600 font-bold">✓</span>
              <span>
                <strong>Clinical + AI Approach:</strong> Combines standardized PCL-5 assessment with AI-powered narrative
                analysis for comprehensive evaluation
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-600 font-bold">✓</span>
              <span>
                <strong>Hybrid Risk Scoring:</strong> The underlying AI analyzes both your clinical questionnaire and narrative at the same time to ensure both clinical
                validity and contextual understanding.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-600 font-bold">✓</span>
              <span>Securely encrypted database architecture aligned with patient privacy guidelines</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-600 font-bold">✓</span>
              <span>Complete assessment history tracking with progress visualization</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-600 font-bold">✓</span>
              <span>Personalized resource recommendations based on risk level</span>
            </li>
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
