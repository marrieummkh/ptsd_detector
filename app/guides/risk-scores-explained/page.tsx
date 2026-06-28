"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function RiskScoresExplainedGuide() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Risk Scores Explained</h1>
          <p className="text-lg text-gray-600">Understanding what your risk score means and how it's calculated</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What is a Risk Score?</h2>
          <p className="text-gray-600 mb-4">
            Your risk score is a numerical indicator (0-100) that represents the likelihood of PTSD based on a hybrid
            assessment combining your PCL-5 questionnaire scores and AI-powered narrative analysis. This dual-method
            approach ensures both clinical validity and contextual understanding.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Score Ranges and Meanings</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <p className="text-gray-600 mb-2">
              <strong>0-39:</strong> Low Risk - Minimal indicators of PTSD. Continue monitoring your mental health.
            </p>
            <p className="text-gray-600 mb-2">
              <strong>40-69:</strong> Moderate Risk - Noticeable PTSD-related markers. Consider speaking with a healthcare
              provider or mental health professional.
            </p>
            <p className="text-gray-600">
              <strong>70-100:</strong> High Risk - Strong indicators requiring attention. We strongly recommend consulting
              with a mental health professional.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How Scores Are Calculated</h2>
          <p className="text-gray-600 mb-4">
            Our Risk Assessment uses a <strong>hybrid calculation model</strong> powered by an advanced AI system.
          </p>

          <div className="bg-teal-50 border border-teal-200 p-6 rounded-lg mb-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Hybrid-BERT-PCL5 Evaluation</h3>
            <p className="text-gray-700 mb-2">
              Instead of treating your questionnaire answers and your written narrative as two separate tests, our AI evaluates them simultaneously to provide a unified risk profile:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
              <li><strong>Clinical Foundation:</strong> It analyzes your 20-question PCL-5 score to understand the base severity of your symptoms.</li>
              <li><strong>Contextual Insight:</strong> It simultaneously reads your free-text narrative using advanced Natural Language Processing to detect trauma indicators, emotional language, and specific linguistic patterns.</li>
              <li><strong>Final Risk Score:</strong> The artificial intelligence model fuses both these inputs to output a single, comprehensive Risk Score (0-100).</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">PCL-5 Score Interpretation</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <p className="text-gray-700 mb-3">
              Your PCL-5 total score provides important clinical context before the AI evaluation:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li><strong>0-30:</strong> Below clinical threshold - minimal PTSD symptoms</li>
              <li><strong>31-33:</strong> Clinical threshold - suggests probable PTSD</li>
              <li><strong>34-50:</strong> Moderate symptom severity</li>
              <li><strong>51-80:</strong> High symptom severity</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Important Considerations</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li><strong>Scores are indicators, not diagnoses</strong> - always consult a mental health professional for diagnosis</li>
            <li><strong>Hybrid approach:</strong> Combines standardized clinical assessment (PCL-5) with AI analysis for comprehensive evaluation</li>
            <li><strong>Multiple assessments:</strong> Tracking scores over time provides better insights than a single assessment</li>
            <li><strong>Context matters:</strong> Your narrative provides important context that complements the structured PCL-5 assessment</li>
            <li><strong>Score variation:</strong> Your score may vary based on your current emotional state and the content you share</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What to Do With Your Score</h2>
          <ol className="list-decimal list-inside text-gray-600 space-y-2 mb-4">
            <li>Review the detailed analysis report</li>
            <li>Access recommended mental health resources</li>
            <li>Share results with a healthcare professional</li>
            <li>Track changes over time with repeated assessments</li>
          </ol>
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
