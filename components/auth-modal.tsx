"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { saveAuthEvent, createUser } from "@/lib/data-store"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  initialMode: "login" | "signup"
  onSuccess?: () => void
}

export default function AuthModal({ isOpen, onClose, initialMode, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [country, setCountry] = useState("Pakistan")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [confirmPasswordError, setConfirmPasswordError] = useState("")
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmailSent, setResetEmailSent] = useState(false)

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Password validation function
  const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []

    if (password.length < 8) {
      errors.push("Password must be at least 8 characters")
    }

    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter")
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push("Password must contain at least one special character")
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (value && !validateEmail(value)) {
      setEmailError("Please enter a valid email address")
    } else {
      setEmailError("")
    }
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    if (mode === "signup" && value) {
      const validation = validatePassword(value)
      if (!validation.isValid) {
        setPasswordError(validation.errors[0]) // Show first error
      } else {
        setPasswordError("")
      }
    } else {
      setPasswordError("")
    }

    // Update confirm password error if passwords don't match
    if (confirmPassword && value !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match")
    } else {
      setConfirmPasswordError("")
    }
  }

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value)
    if (value && password && value !== password) {
      setConfirmPasswordError("Passwords do not match")
    } else {
      setConfirmPasswordError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage("")
    setEmailError("")
    setPasswordError("")
    setConfirmPasswordError("")

    // Validate email
    if (!email) {
      setEmailError("Email is required")
      setIsLoading(false)
      return
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address")
      setIsLoading(false)
      return
    }

    // Validate password
    if (!password) {
      setPasswordError("Password is required")
      setIsLoading(false)
      return
    }

    if (mode === "signup") {
      const passwordValidation = validatePassword(password)
      if (!passwordValidation.isValid) {
        setPasswordError(passwordValidation.errors[0])
        setIsLoading(false)
        return
      }

      // Validate confirm password
      if (!confirmPassword) {
        setConfirmPasswordError("Please confirm your password")
        setIsLoading(false)
        return
      }

      if (password !== confirmPassword) {
        setConfirmPasswordError("Passwords do not match")
        setIsLoading(false)
        return
      }
    }

    // Use Firebase Auth for authentication
    try {
      if (mode === "login") {
        if (!auth) {
          setMessage("Authentication service is not available. Please try again later.")
          setIsLoading(false)
          return
        }

        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        const user = userCredential.user

        // User info is now managed by Firebase Auth state

        // Firestore: store login event (best-effort, non-blocking)
        void saveAuthEvent({ email, mode: "login", timestamp: new Date() })

        setMessage(`Welcome back! Logged in as ${email}`)
        setTimeout(() => {
          onClose()
          onSuccess?.()
          const currentPath = window.location.pathname
          if (currentPath.includes("/assessment")) {
            window.location.reload()
          } else {
            window.location.href = "/"
          }
        }, 1000)
      } else {
        if (!auth) {
          setMessage("Authentication service is not available. Please try again later.")
          setIsLoading(false)
          return
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        const user = userCredential.user

        // Extract name from email (use email prefix as name, or email itself)
        const name = email.split("@")[0] || email

        // Create user document in Firestore
        try {
          await createUser({
            uid: user.uid,
            name: name,
            email: email,
            totalAssessments: 0,
            country: country,
          })
        } catch (userError) {
          console.error("Failed to create user document:", userError)
          // Continue even if user document creation fails
        }

        // User info is now managed by Firebase Auth state

        // Firestore: store signup event (best-effort, non-blocking)
        void saveAuthEvent({ email, mode: "signup", timestamp: new Date() })

        setMessage(`Account created successfully for ${email}`)
        setTimeout(() => {
          onClose()
          onSuccess?.()
          const currentPath = window.location.pathname
          if (currentPath.includes("/assessment")) {
            window.location.reload()
          } else {
            window.location.href = "/"
          }
        }, 1000)
      }
    } catch (error: any) {
      console.error("Authentication error:", error)
      let errorMessage = "An error occurred during authentication. Please try again."
      
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered. Please sign in instead."
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address. Please check and try again."
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Please use a stronger password."
      } else if (error.code === "auth/user-not-found") {
        errorMessage = "No account found with this email. Please sign up first."
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Incorrect password. Please try again."
      } else if (error.message) {
        errorMessage = error.message
      }

      setMessage(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage("")
    setEmailError("")

    if (!email) {
      setEmailError("Please enter your email address")
      setIsLoading(false)
      return
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address")
      setIsLoading(false)
      return
    }

    try {
      if (!auth) {
        setMessage("Authentication service is not available. Please try again later.")
        setIsLoading(false)
        return
      }

      await sendPasswordResetEmail(auth, email)
      setResetEmailSent(true)
      setMessage("Password reset email sent! Please check your inbox and follow the instructions.")
    } catch (error: any) {
      console.error("Password reset error:", error)
      let errorMessage = "Failed to send password reset email. Please try again."
      
      if (error.code === "auth/user-not-found") {
        errorMessage = "No account found with this email address."
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address. Please check and try again."
      } else if (error.message) {
        errorMessage = error.message
      }

      setMessage(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full">
        {/* Close button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition">
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {showForgotPassword 
                ? "Reset Password" 
                : mode === "login" 
                ? "Welcome Back" 
                : "Create Account"}
            </h2>
            <p className="text-gray-600">
              {showForgotPassword
                ? "Enter your email address and we'll send you a link to reset your password"
                : mode === "login"
                ? "Sign in to access your dashboard"
                : "Join us to get started with PTSD detection"}
            </p>
          </div>

          {/* Forgot Password Form */}
          {showForgotPassword ? (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  required
                  className={`w-full ${emailError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                />
                {emailError && <p className="mt-1 text-sm text-red-600">{emailError}</p>}
              </div>

              {message && (
                <div
                  className={`p-3 rounded-lg text-sm ${
                    message.toLowerCase().includes("failed") ||
                    message.toLowerCase().includes("error") ||
                    message.toLowerCase().includes("invalid")
                      ? "bg-red-50 text-red-700"
                      : "bg-teal-50 text-teal-700"
                  }`}
                >
                  {message}
                </div>
              )}

              <Button type="submit" disabled={isLoading} className="w-full bg-teal-500 hover:bg-teal-600 text-white mt-6">
                {isLoading ? "Sending..." : resetEmailSent ? "Email Sent!" : "Send Reset Link"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(false)
                    setResetEmailSent(false)
                    setMessage("")
                    setEmail("")
                  }}
                  className="text-sm text-teal-600 font-semibold hover:text-teal-700 transition"
                >
                  Back to Login
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                required
                className={`w-full ${emailError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
              />
              {emailError && <p className="mt-1 text-sm text-red-600">{emailError}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                required
                className={`w-full ${passwordError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
              />
              {passwordError && <p className="mt-1 text-sm text-red-600">{passwordError}</p>}
              {mode === "signup" && !passwordError && password && (
                <p className="mt-1 text-xs text-gray-500">
                  Password requirements: 8+ characters, 1 uppercase letter, 1 special character
                </p>
              )}
              {mode === "login" && (
                <div className="mt-2 text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      setShowForgotPassword(true)
                      setMessage("")
                    }}
                    className="text-sm text-teal-600 font-semibold hover:text-teal-700 transition"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </div>

            {mode === "signup" && (
              <>
                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                    required
                    className={`w-full ${confirmPasswordError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {confirmPasswordError && <p className="mt-1 text-sm text-red-600">{confirmPasswordError}</p>}
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                    Country / Region
                  </label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300 focus:border-teal-500 focus:ring-teal-500 focus:ring-1"
                  >
                    <option value="Pakistan">🇵🇰 Pakistan</option>
                    <option value="Global">🌐 Global / United States</option>
                    <option value="United Kingdom">🇬🇧 United Kingdom</option>
                    <option value="Canada">🇨🇦 Canada</option>
                    <option value="Australia">🇦🇺 Australia</option>
                  </select>
                </div>
              </>
            )}

            {message && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  message.toLowerCase().includes("error") ||
                  message.toLowerCase().includes("not match") ||
                  message.toLowerCase().includes("do not") ||
                  message.toLowerCase().includes("must be") ||
                  message.toLowerCase().includes("invalid")
                    ? "bg-red-50 text-red-700"
                    : "bg-teal-50 text-teal-700"
                }`}
              >
                {message}
              </div>
            )}

            <Button type="submit" disabled={isLoading} className="w-full bg-teal-500 hover:bg-teal-600 text-white mt-6">
              {isLoading ? "Processing..." : mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </form>
          )}

          {/* Toggle mode */}
          <div className="mt-6 text-center text-sm text-gray-600">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login")
                setEmail("")
                setPassword("")
                setConfirmPassword("")
                setMessage("")
              }}
              className="text-teal-600 font-semibold hover:text-teal-700 transition"
            >
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
