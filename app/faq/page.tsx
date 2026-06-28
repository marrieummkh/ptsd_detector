"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { ChevronDown } from "lucide-react"

export default function FAQPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  const faqs = [
    {
      question: "What is PTSD DETECTOR?",
      answer:
        "PTSD DETECTOR is an AI-powered platform that combines the standardized PCL-5 (PTSD Checklist for DSM-5) questionnaire with AI-powered narrative analysis to provide comprehensive PTSD risk assessment. Users complete a 20-question clinical assessment and provide a free-text narrative, which are analyzed together to generate a risk score (0-100).",
    },
    {
      question: "What is the PCL-5 questionnaire?",
      answer:
        "The PCL-5 (PTSD Checklist for DSM-5) is a standardized 20-item self-report measure that assesses PTSD symptoms. It covers four symptom clusters: Re-experiencing, Avoidance, Negative Alterations, and Hyperarousal. Each question is rated 0-4, with total scores ranging from 0-80. A score of 31-33 or higher suggests probable PTSD.",
    },
    {
      question: "How is the risk score calculated?",
      answer:
        "Our system uses a hybrid AI evaluation approach. We feed your PCL-5 results and your written narrative directly into our Hybrid-BERT-PCL5 artificial intelligence model. The PCL-5 provides clinical severity, while the AI analyzes the contextual language of your narrative to predict a comprehensive Risk Score out of 100.",
    },
    {
      question: "How secure is my data?",
      answer:
        "The PTSD Detector encrypts all assessment data using 256-bit encryption protocols. Furthermore, server-side Firestore security rules ensure that your clinical screening data remains private and is only accessible by you.",
    },
    {
      question: "How accurate is the assessment?",
      answer:
        "Our hybrid approach combines the clinically validated PCL-5 assessment (which has established reliability and validity) with AI-powered narrative analysis. The PCL-5 component ensures clinical validity, while the AI analysis provides additional contextual insights. However, results should be used as screening tools in conjunction with professional clinical judgment, not as definitive diagnoses.",
    },
    {
      question: "What type of resources are available for patients?",
      answer:
        "We provide tailored mental health support options including referrals to therapists, crisis hotlines, support groups, and evidence-based treatment resources based on individual risk profiles.",
    },
    {
      question: "Can I track patient progress over time?",
      answer:
        "Yes, our progress tracking system stores historical data and provides visualization of risk trends, enabling clinicians to monitor patient improvement and adjust treatment strategies accordingly.",
    },
    {
      question: "What support do you offer?",
      answer:
        "We provide 24/7 customer support through email and phone. Enterprise customers receive dedicated support specialists for technical assistance and training.",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onAuthClick={openAuth} />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 mb-12">Find answers to common questions about PTSD DETECTOR</p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center p-6 hover:bg-gray-50 transition"
                >
                  <h3 className="text-lg font-semibold text-gray-900 text-left">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-teal-600 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6 text-gray-700 border-t border-gray-200">{faq.answer}</div>
                )}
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
