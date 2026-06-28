"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"

export default function BlogPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  const posts = [
    {
      title: "Understanding PTSD: Symptoms and Early Warning Signs",
      excerpt: "Learn about the key indicators of PTSD and how early detection can lead to better outcomes.",
      date: "June 15, 2026",
      author: "Dr. Ayesha Alvi",
    },
    {
      title: "AI in Mental Health: Revolutionizing Diagnostics",
      excerpt: "Explore how artificial intelligence is transforming mental health assessment and patient care.",
      date: "June 08, 2026",
      author: "Dr. Muhammad Farooq",
    },
    {
      title: "Clinical Best Practices for PTSD Assessment",
      excerpt: "Evidence-based approaches to comprehensive PTSD evaluation and risk assessment.",
      date: "May 28, 2026",
      author: "Dr. Sana Malik",
    },
    {
      title: "Trauma-Informed Care: A Holistic Approach",
      excerpt: "Understanding the principles of trauma-informed care in modern clinical practice.",
      date: "May 12, 2026",
      author: "Dr. Zainab Hashmi",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">PTSD DETECTOR Blog</h1>
          <p className="text-lg text-gray-600 mb-12">
            Insights, research, and best practices in mental health and PTSD detection
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span>by {post.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} initialMode={authMode} />
    </div>
  )
}
