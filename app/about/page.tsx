"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"

export default function AboutPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="space-y-8">
          <div className="border-b border-gray-100 pb-8 mb-8">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              About <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">PTSD DETECTOR</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              An innovative, secure AI-powered platform designed to support early detection, assessment, and 
              personalized guidance for Post-Traumatic Stress Disorder.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To provide mental health professionals with advanced, accessible, and reliable AI tools that enable
                early detection of PTSD, ultimately improving patient outcomes and reducing the burden of undiagnosed
                trauma.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To create a world where PTSD is detected early through innovative technology, enabling timely
                intervention and meaningful recovery for millions of trauma survivors worldwide.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why PTSD DETECTOR?</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>
                  <strong>PCL-5 Clinical Assessment:</strong> Standardized 20-question PTSD Checklist for DSM-5 with
                  established clinical validity
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>
                  <strong>Hybrid Risk Calculation:</strong> Simultaneous AI evaluation of structured clinical scores and deep narrative text analysis.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Strict clinical data confidentiality and secure database encryption</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Personalized resource delivery based on risk level assessment</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Complete assessment history tracking with progress visualization</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialMode={authMode} />
    </div>
  )
}
