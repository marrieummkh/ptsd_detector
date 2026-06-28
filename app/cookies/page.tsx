"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"

export default function CookiesPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold text-gray-900">Cookie Policy</h1>

          <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">1. What Are Cookies?</h2>
              <p>
                Cookies are small pieces of data stored on your device (computer or mobile device) when you visit our
                website. They help us recognize you and remember your preferences for a better user experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900">Essential Cookies</h3>
                  <p>
                    These cookies are necessary for the website to function properly. They enable core functionality
                    such as security and network management.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Performance Cookies</h3>
                  <p>
                    These cookies help us understand how visitors interact with our website by collecting anonymous
                    information.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Functional Cookies</h3>
                  <p>These cookies remember your choices and settings to provide a personalized experience.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">3. How We Use Cookies</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To remember your login information and preferences</li>
                <li>To understand how you use our platform</li>
                <li>To improve our services and user experience</li>
                <li>To serve you relevant content and advertisements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Your Cookie Choices</h2>
              <p>
                You have the right to choose whether or not to accept cookies. However, please note that if you choose
                to refuse cookies, you may not be able to use all the functionality of our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Contact Us</h2>
              <p>If you have questions about our use of cookies, please contact us at: cookies@ptsddetector.ai</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialMode={authMode} />
    </div>
  )
}
