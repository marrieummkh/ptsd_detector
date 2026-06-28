"use client"

import { ExternalLink, Phone, Globe, Users, BookOpen, Heart, MapPin } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface MentalHealthResource {
  id: string
  title: string
  description: string
  category: "Crisis" | "Therapy" | "Support" | "Education" | "Hotline"
  url?: string
  phone?: string
  available24h?: boolean
  free?: boolean
  region: "Pakistan" | "Global" | "United Kingdom" | "Canada" | "Australia"
}

// Static resources database localized across several major countries
const DEFAULT_RESOURCES: MentalHealthResource[] = [
  // --- PAKISTAN RESOURCES ---
  {
    id: "pk-1",
    title: "Umang Pakistan Helpline",
    description: "Free, confidential 24/7 mental health support and suicide prevention helpline in Pakistan, officially recognized by the WHO.",
    category: "Crisis",
    phone: "0311-7786264",
    available24h: true,
    free: true,
    url: "https://www.umangpakistan.org",
    region: "Pakistan",
  },
  {
    id: "pk-2",
    title: "Taskeen Mental Health Helpline",
    description: "Free mental health support, emotional wellness counseling, and clinical psychiatric referrals across Pakistan.",
    category: "Support",
    phone: "0316-8275336",
    available24h: false,
    free: true,
    url: "https://taskeen.org",
    region: "Pakistan",
  },
  {
    id: "pk-3",
    title: "Rozan Support Helpline",
    description: "Toll-free helpline providing emotional support, phone counseling, and guidance for distress and abuse survivors in Pakistan.",
    category: "Crisis",
    phone: "0800-22444",
    available24h: false,
    free: true,
    url: "https://rozan.org",
    region: "Pakistan",
  },
  {
    id: "pk-4",
    title: "Sehat Kahani (Tele-Mental Health)",
    description: "Connect instantly with qualified female psychologists and psychiatrists via tele-consultation across Pakistan.",
    category: "Therapy",
    url: "https://sehatkahani.com",
    free: false,
    region: "Pakistan",
  },

  // --- UNITED KINGDOM RESOURCES ---
  {
    id: "uk-1",
    title: "Samaritans UK Crisis Line",
    description: "Free, confidential 24/7 emotional support phone service for anyone in distress across the UK.",
    category: "Crisis",
    phone: "116 123",
    available24h: true,
    free: true,
    url: "https://www.samaritans.org",
    region: "United Kingdom",
  },
  {
    id: "uk-2",
    title: "NHS 111 Mental Health Services",
    description: "Access local urgent mental health services and professional assessment via the NHS 111 hotline.",
    category: "Crisis",
    phone: "111",
    available24h: true,
    free: true,
    url: "https://www.nhs.uk/nhs-services/mental-health-services/",
    region: "United Kingdom",
  },
  {
    id: "uk-3",
    title: "Mind UK Mental Health Support",
    description: "Providing mental health advice, support resources, and local community assistance groups in England and Wales.",
    category: "Support",
    url: "https://www.mind.org.uk",
    free: true,
    region: "United Kingdom",
  },

  // --- CANADA RESOURCES ---
  {
    id: "ca-1",
    title: "Suicide Crisis Helpline Canada",
    description: "Free 24/7 national bilingual hotline for mental health crisis support and suicide prevention.",
    category: "Crisis",
    phone: "988",
    available24h: true,
    free: true,
    url: "https://988.ca",
    region: "Canada",
  },
  {
    id: "ca-2",
    title: "Wellness Together Canada",
    description: "Free online mental health resources, tools, and professional telephone counseling funded by the Canadian Government.",
    category: "Support",
    phone: "1-866-585-0445",
    available24h: true,
    free: true,
    url: "https://www.wellnesstogether.ca",
    region: "Canada",
  },

  // --- AUSTRALIA RESOURCES ---
  {
    id: "au-1",
    title: "Lifeline Australia",
    description: "National charity providing all Australians experiencing emotional distress with access to 24/7 crisis support.",
    category: "Crisis",
    phone: "13 11 14",
    available24h: true,
    free: true,
    url: "https://www.lifeline.org.au",
    region: "Australia",
  },
  {
    id: "au-2",
    title: "Beyond Blue Support Service",
    description: "Information and advice on anxiety, depression, and trauma-related wellness with 24/7 phone support.",
    category: "Support",
    phone: "1300 22 4636",
    available24h: true,
    free: true,
    url: "https://www.beyondblue.org.au",
    region: "Australia",
  },

  // --- GLOBAL / USA RESOURCES ---
  {
    id: "1",
    title: "National Suicide Prevention Lifeline (US)",
    description: "Free, confidential 24/7 crisis and suicide prevention helpline across the United States.",
    category: "Crisis",
    phone: "988",
    available24h: true,
    free: true,
    region: "Global",
  },
  {
    id: "2",
    title: "Crisis Text Line (US & Global)",
    description: "Free 24/7 crisis support via text message. Available worldwide.",
    category: "Crisis",
    phone: "Text HOME to 741741",
    available24h: true,
    free: true,
    url: "https://www.crisistextline.org",
    region: "Global",
  },
  {
    id: "4",
    title: "Psychology Today Therapist Directory",
    description: "Find local licensed trauma therapists and counselors globally.",
    category: "Therapy",
    url: "https://www.psychologytoday.com",
    free: false,
    region: "Global",
  },
  {
    id: "5",
    title: "BetterHelp Online Counseling",
    description: "Professional, licensed therapy accessible online worldwide from any device.",
    category: "Therapy",
    url: "https://www.betterhelp.com",
    free: false,
    region: "Global",
  },
  {
    id: "6",
    title: "National Alliance on Mental Illness (NAMI)",
    description: "Advocacy, educational resources, and local support networks.",
    category: "Support",
    url: "https://www.nami.org",
    free: true,
    region: "Global",
  },
  {
    id: "7",
    title: "PTSD Alliance Resources",
    description: "Comprehensive guides, support communities, and clinical information for trauma survivors.",
    category: "Support",
    url: "https://www.ptsdalliance.org",
    free: true,
    region: "Global",
  },
  {
    id: "8",
    title: "National Center for PTSD",
    description: "World-class educational resources and research on PTSD treatment.",
    category: "Education",
    url: "https://www.ptsd.va.gov",
    free: true,
    region: "Global",
  },
  {
    id: "10",
    title: "7 Cups Listening Service",
    description: "Free emotional support and active listening from certified listeners.",
    category: "Support",
    url: "https://www.7cups.com",
    free: true,
    region: "Global",
  },
]

interface ResourcesListProps {
  riskScore?: string | number
  customResources?: MentalHealthResource[]
  userRegion?: string
}

export default function ResourcesList({ riskScore, customResources, userRegion }: ResourcesListProps) {
  const resources = customResources || DEFAULT_RESOURCES

  // Automatically resolve the active country region
  // Fallback to "Pakistan" for demo safety, or "Global"
  const resolvedRegion = userRegion && userRegion !== "undefined" && userRegion !== "null"
    ? userRegion
    : "Pakistan"

  // Filter based on risk score and the dynamically resolved profile country/region
  const getFilteredResources = () => {
    let filtered = resources

    // 1. Filter by Risk Score first
    if (riskScore) {
      if (typeof riskScore === "number" && riskScore >= 70) {
        filtered = resources.filter((r) => r.category === "Crisis" || r.category === "Therapy")
      } else if (typeof riskScore === "string" && riskScore.toLowerCase().includes("high")) {
        filtered = resources.filter((r) => r.category === "Crisis" || r.category === "Therapy")
      } else if (typeof riskScore === "number" && riskScore >= 40) {
        filtered = resources.filter((r) => r.category !== "Crisis")
      } else {
        filtered = resources.filter((r) => r.category === "Education" || r.category === "Support")
      }
    }

    // 2. Filter: Show selected country resources + Global resources together
    filtered = filtered.filter((r) => r.region === resolvedRegion || r.region === "Global")

    // 3. Sort: Put selected country resources first, followed by Global resources
    return [...filtered].sort((a, b) => {
      if (a.region === resolvedRegion && b.region !== resolvedRegion) return -1
      if (a.region !== resolvedRegion && b.region === resolvedRegion) return 1
      return 0
    })
  }

  const filteredResources = getFilteredResources()

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Crisis":
        return Phone
      case "Therapy":
        return Heart
      case "Support":
        return Users
      case "Education":
        return BookOpen
      default:
        return Globe
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Crisis":
        return "bg-red-100 text-red-700 border-red-200"
      case "Therapy":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Support":
        return "bg-teal-100 text-teal-700 border-teal-200"
      case "Education":
        return "bg-purple-100 text-purple-700 border-purple-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getRegionEmoji = (regionName: string) => {
    switch (regionName) {
      case "Pakistan":
        return "🇵🇰 Pakistan"
      case "United Kingdom":
        return "🇬🇧 United Kingdom"
      case "Canada":
        return "🇨🇦 Canada"
      case "Australia":
        return "🇦🇺 Australia"
      default:
        return "🌐 Global / Int'l"
    }
  }

  return (
    <div className="w-full space-y-6">
      {/* Support Region Confirmation Banner */}
      <Card className="bg-gray-50 border border-gray-200 shadow-sm">
        <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-teal-100 text-teal-700 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">Customized Local Support</h3>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                Automatically localized to your region: <span className="font-semibold text-teal-600">{getRegionEmoji(resolvedRegion)}</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resource cards display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((resource) => {
          const IconComponent = getCategoryIcon(resource.category)
          return (
            <Card key={resource.id} className="hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col justify-between">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getCategoryColor(resource.category)}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                        {resource.title}
                      </CardTitle>
                      <Badge
                        variant="outline"
                        className={`mt-1 text-[10px] font-bold uppercase tracking-wider ${
                          resource.region === "Pakistan"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : resource.region === "Global"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "bg-gray-100 text-gray-700 border-gray-200"
                        }`}
                      >
                        {getRegionEmoji(resource.region)}
                      </Badge>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`${getCategoryColor(resource.category)} border text-xs`}
                  >
                    {resource.category}
                  </Badge>
                </div>
                <CardDescription className="text-sm text-gray-600 mt-2">
                  {resource.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-6 space-y-4">
                <div className="space-y-3">
                  {resource.phone && (
                    <div className="flex items-center gap-2.5 text-sm bg-gray-50 p-2.5 rounded-lg border border-gray-200">
                      <Phone className="w-4 h-4 text-teal-600" />
                      <span className="font-bold text-gray-900">{resource.phone}</span>
                      {resource.available24h && (
                        <Badge variant="outline" className="ml-auto text-[10px] font-bold bg-teal-50 text-teal-700 border-teal-200">
                          24/7 SUPPORT
                        </Badge>
                      )}
                    </div>
                  )}

                  {resource.url && (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex items-center gap-2 font-bold w-full sm:w-auto border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                      >
                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                          Visit Resource Website
                          <ExternalLink className="w-4 h-4 text-teal-500" />
                        </a>
                      </Button>
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap">
                    {resource.free && (
                      <Badge variant="outline" className="text-xs font-semibold bg-green-50 text-green-700 border-green-200">
                        100% Free Service
                      </Badge>
                    )}
                    {resource.available24h && (
                      <Badge variant="outline" className="text-xs font-semibold bg-gray-50 text-gray-600">
                        24/7 Helpline
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <Globe className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No resources found matching the criteria.</p>
        </div>
      )}
    </div>
  )
}
