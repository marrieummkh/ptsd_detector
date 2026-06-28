"use client"

import { MessageSquare, Activity, Lightbulb, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Pipeline() {
  const router = useRouter()

  const steps = [
    {
      icon: MessageSquare,
      title: "Complete Assessment",
      description: "Fill out the PCL-5 questionnaire (20 questions) and provide a free-text narrative about your experiences.",
    },
    {
      icon: Activity,
      title: "Hybrid Analysis",
      description: "Our system combines your PCL-5 scores with AI-powered narrative analysis to calculate a comprehensive risk score.",
    },
    {
      icon: Lightbulb,
      title: "Get Risk Score",
      description: "Receive a detailed risk assessment (0-100) with clear categorization: Low, Moderate, or High Risk.",
    },
    {
      icon: CheckCircle,
      title: "Access Resources",
      description: "View personalized mental health resources, track your progress, and monitor your assessment history.",
    },
  ]

  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How PTSD DETECTOR Works</h2>
          <p className="text-lg text-gray-600">
            A simple four-step process to detect PTSD indicators and get personalized insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <div key={index} className="relative">
                <div className="bg-white rounded-lg border border-gray-200 p-6 h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-teal-600" />
                    </div>
                    <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Ready to understand your mental health better?</p>
          <button
            onClick={() => router.push("/assessment")}
            className="px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Start Your Assessment
          </button>
        </div>
      </div>
    </section>
  )
}
