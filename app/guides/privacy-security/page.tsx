"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import AuthModal from "@/components/auth-modal"

export default function PrivacySecurityGuide() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy & Security</h1>
          <p className="text-lg text-gray-600">How we protect your data and your privacy rights</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Encryption</h2>
          <p className="text-gray-600 mb-4">
            All your personal data and assessment submissions are encrypted using 256-bit SSL encryption. This ensures
            that your sensitive information remains confidential and secure from unauthorized access.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Clinical Data Protection Protocols</h2>
          <p className="text-gray-600 mb-4">
            The PTSD Detector is designed with strict patient confidentiality protocols. We maintain strict authorization standards for protecting personal health screenings and patient history records, aligned with institutional clinical research guidelines.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">System Integrity & Verification</h2>
          <p className="text-gray-600 mb-4">
            We enforce server-side validation rules in Firebase Firestore, ensuring that only authenticated users can access their own screening records. Regular testing verifies secure API data transfers between the Next.js frontend and the Flask AI server.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Your Privacy Rights</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Right to access: You can request and view all your personal data</li>
            <li>Right to deletion: You can request deletion of your account and data</li>
            <li>Right to portability: You can export your data in a standard format</li>
            <li>Right to opt-out: You can manage your communication preferences</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Usage</h2>
          <p className="text-gray-600 mb-4">
            We never sell your data to third parties. Your assessment data is used solely for providing you with
            personalized analysis and recommendations. We may use anonymized, aggregated data for research and improving
            our services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Security Best Practices</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Use a strong, unique password for your account</li>
            <li>Never share your login credentials with anyone</li>
            <li>Log out when using shared devices</li>
            <li>Keep your contact information up to date</li>
            <li>Report any suspicious activity immediately</li>
          </ul>
        </div>
      </main>

      <Footer />
      {authMode && <AuthModal isOpen={true} initialMode={authMode} onClose={() => setAuthMode(null)} />}
    </div>
  )
}
