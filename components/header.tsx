"use client"

import { useState, useEffect } from "react"
import { Menu, X, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"

interface HeaderProps {
  onAuthClick: (mode: "login" | "signup") => void
}

export default function Header({ onAuthClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()

  const handleLogout = async () => {
    // Sign out from Firebase Auth
    const { auth } = await import("@/lib/firebase")
    const { signOut } = await import("firebase/auth")
    if (auth) {
      try {
        await signOut(auth)
        window.location.reload()
      } catch (error) {
        console.error("Error signing out from Firebase:", error)
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">PD</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PTSD DETECTOR</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-gray-700 hover:text-teal-600 transition">
              Home
            </a>
            <a href="/about" className="text-gray-700 hover:text-teal-600 transition">
              About
            </a>
            <a href="/features" className="text-gray-700 hover:text-teal-600 transition">
              Features
            </a>
            <a href="/assessment" className="text-gray-700 hover:text-teal-600 transition">
              Assessment
            </a>
            {isAuthenticated && (
              <a href="/dashboard" className="text-gray-700 hover:text-teal-600 transition">
                Dashboard
              </a>
            )}
            <a href="/contact" className="text-gray-700 hover:text-teal-600 transition">
              Contact
            </a>
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3 ml-8">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">{user?.email || ""}</span>
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                  onClick={() => onAuthClick("login")}
                >
                  Login
                </Button>
                <Button className="bg-teal-500 hover:bg-teal-600 text-white" onClick={() => onAuthClick("signup")}>
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <nav className="flex flex-col gap-3 pt-4">
              <a href="/" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                Home
              </a>
              <a href="/about" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                About
              </a>
              <a href="/features" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                Features
              </a>
              <a href="/assessment" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                Assessment
              </a>
              {isAuthenticated && (
                <a href="/dashboard" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                  Dashboard
                </a>
              )}
              <a href="/contact" className="text-gray-700 hover:text-teal-600 transition px-4 py-2">
                Contact
              </a>
              <div className="px-4 pt-2 border-t border-gray-100">
                {isAuthenticated ? (
                  <>
                    <p className="text-sm text-gray-600 mb-2">{user?.email || ""}</p>
                    <Button
                      className="w-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center gap-2"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                      onClick={() => onAuthClick("login")}
                    >
                      Login
                    </Button>
                    <Button
                      className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
                      onClick={() => onAuthClick("signup")}
                    >
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
