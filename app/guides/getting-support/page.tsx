"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function GettingSupportGuide() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Getting Support</h1>
          <p className="text-lg text-gray-600">How to get help when you need it</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Our Support Team</h2>
          <p className="text-gray-600 mb-4">
            Our dedicated support team is available 24/7 to assist you with any questions or issues you may encounter.
            We typically respond to inquiries within 2 hours.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Ways to Reach Us</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <p className="text-gray-600 mb-2">
              <strong>Email:</strong> contact@ptsddetector.ai
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Phone:</strong> +92 370 5954448
            </p>
            <p className="text-gray-600">
              <strong>Address:</strong> Foundation University, Rawalpindi
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Common Issues and Solutions</h2>
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Can't log into my account?</h3>
            <p className="text-gray-600 mb-4">
              Use the "Forgot Password" feature to reset your password. If you still have issues, contact our support
              team.
            </p>
          </div>
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">How long does an assessment take?</h3>
            <p className="text-gray-600 mb-4">Most assessments are processed within 30 seconds of submission.</p>
          </div>
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Can I delete my data?</h3>
            <p className="text-gray-600 mb-4">
              Yes, you can request account deletion and permanent data removal at any time.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Mental Health Crisis Support</h2>
          <p className="text-gray-600 mb-4">
            If you are experiencing a mental health crisis or having thoughts of self-harm, please reach out to
            professional help immediately:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>
              <strong>National Suicide Prevention Lifeline:</strong> 1-800-273-8255
            </li>
            <li>
              <strong>Crisis Text Line:</strong> Text HOME to 741741
            </li>
            <li>
              <strong>Emergency Services:</strong> Call 911
            </li>
          </ul>
        </div>
      </main>

      <Footer />
      {authMode && <AuthModal isOpen={true} initialMode={authMode} onClose={() => setAuthMode(null)} />}
    </div>
  )
}
