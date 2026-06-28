"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Pipeline from "@/components/pipeline"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { useAuth } from "@/hooks/use-auth"

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push("/assessment")
    } else {
      openAuth("signup")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1">
        <Hero onGetStarted={handleGetStarted} />
        <Features />
        <Pipeline />
      </main>
      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialMode={authMode} />
    </div>
  )
}
