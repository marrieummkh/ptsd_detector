import { Brain, Lock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description:
        "Automatic text analysis using advanced machine learning algorithms to identify PTSD indicators with high accuracy.",
    },
    {
      icon: Lock,
      title: "Privacy Protected",
      description: "Your data is encrypted and confidential. We never share your information with third parties.",
    },
    {
      icon: TrendingUp,
      title: "Accurate Insights",
      description: "High precision detection enabling early intervention and personalized recommendations.",
    },
  ]

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose PTSD DETECTOR?</h2>
          <p className="text-lg text-gray-600">
            Advanced features designed for accurate and confidential PTSD detection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card
                key={index}
                className="border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-teal-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
