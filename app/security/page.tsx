"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { Lock, Shield, Database, AlertCircle } from "lucide-react"

export default function SecurityPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  const securityFeatures = [
    {
      icon: Lock,
      title: "Secure Sessions & Auth",
      description: "Uses Firebase Authentication SDK to implement token-based session management, preventing session hijacking.",
    },
    {
      icon: Shield,
      title: "Firestore Security Rules",
      description: "Server-side rules enforce strict data boundaries so users can only read or write their own assessment records.",
    },
    {
      icon: Database,
      title: "AES-256 Cloud Encryption",
      description: "Data stored in Google Cloud Firebase is automatically encrypted at rest and in transit using SSL/TLS.",
    },
    {
      icon: AlertCircle,
      title: "Server-Authoritative Validation",
      description: "Clinical decision matrix and character validation are performed on the server-side to prevent client tampering.",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="space-y-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Security & Architecture</h1>
            <p className="text-lg text-gray-600">
              Your data privacy and security are our highest priorities. The PTSD Detector implements several layers
              of architectural protection to secure screening data.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <Icon className="w-8 h-8 text-teal-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Protection Safeguards</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Isolated NoSQL document database utilizing secure, randomized collection UIDs</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>API Gateway proxying narrative text from client to python AI microservice via HTTPS</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Client-side formatting and character validation protecting endpoints from garbage requests</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-600 font-bold">✓</span>
                <span>Role-based access token verification utilizing the Firebase Admin SDK</span>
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
