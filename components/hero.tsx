"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Sparkles, BrainCircuit, Activity } from "lucide-react"

interface HeroProps {
  onGetStarted: () => void
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative w-full pt-2 pb-8 md:pt-4 md:pb-12 lg:pt-6 lg:pb-16 bg-gradient-to-b from-white via-white to-teal-50/50 overflow-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/30 blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-100/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6 lg:col-span-7 pr-0 lg:pr-8 text-left">
            {/* Pulsing Tag Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-teal-50 border border-teal-200/50 text-teal-700 w-fit shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
              <span>Deep Learning NLP & Clinical Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Early Detection for{" "}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
                PTSD through AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl text-balance">
              Complete the standardized clinical PCL-5 questionnaire and describe your experience in your own words.
              Our advanced hybrid pipeline analyzes both structured clinical markers and narrative text to deliver secure,
              confidential, and objective risk metrics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-8 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-300 flex items-center gap-2 group" 
                onClick={onGetStarted}
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link href="/features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-teal-200 text-teal-600 hover:bg-teal-50 bg-transparent font-bold px-8"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 max-w-md">
              <div>
                <div className="text-2xl font-bold text-gray-900">98%</div>
                <div className="text-xs text-gray-500 mt-0.5">Clinical Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">30s</div>
                <div className="text-xs text-gray-500 mt-0.5">Analysis Time</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-xs text-gray-500 mt-0.5">Secure & Private</div>
              </div>
            </div>
          </div>

          {/* Right - Premium Dynamic Constellation Showcase */}
          <div className="flex items-center justify-center lg:col-span-5 w-full lg:-mt-10">
            <div className="relative w-full max-w-[370px] aspect-square rounded-2xl bg-gradient-to-br from-slate-900 to-teal-950 overflow-hidden shadow-2xl border border-slate-800 group p-6">
              
              {/* Background Grid Pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

              {/* Glowing Radial Orb */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />

              {/* Dynamic Overlay Cards (Glassmorphism Float) */}
              <div className="absolute top-6 left-6 bg-slate-950/65 backdrop-blur-md border border-slate-800 rounded-xl p-3 flex items-center gap-3 shadow-lg animate-bounce [animation-duration:6s] z-10">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Hybrid Processing</div>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 bg-slate-950/65 backdrop-blur-md border border-slate-800 rounded-xl p-3 flex items-center gap-3 shadow-lg animate-bounce [animation-duration:8s] z-10">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Real-Time</div>
                  <div className="text-xs font-bold text-white">Sentiment Scoring</div>
                </div>
              </div>

              {/* Animated Constellation Canvas Illustration */}
              <svg className="w-full h-full p-4" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                {/* Central brain neural core */}
                <circle cx="100" cy="100" r="32" fill="none" stroke="url(#tealGradient)" strokeWidth="1.5" className="animate-spin [animation-duration:20s]" />
                <circle cx="100" cy="100" r="48" fill="none" stroke="url(#cyanGradient)" strokeWidth="1" strokeDasharray="5 5" className="animate-spin [animation-duration:15s] [animation-direction:reverse]" />
                <circle cx="100" cy="100" r="64" fill="none" stroke="#14b8a6" strokeWidth="0.5" opacity="0.15" />

                {/* Connection lines */}
                <g stroke="url(#cyanGradient)" strokeWidth="0.75" opacity="0.4">
                  <line x1="100" y1="100" x2="60" y2="70" />
                  <line x1="100" y1="100" x2="140" y2="70" />
                  <line x1="100" y1="100" x2="60" y2="130" />
                  <line x1="100" y1="100" x2="140" y2="130" />
                  <line x1="60" y1="70" x2="140" y2="70" />
                  <line x1="60" y1="130" x2="140" y2="130" />
                  <line x1="60" y1="70" x2="60" y2="130" />
                  <line x1="140" y1="70" x2="140" y2="130" />
                </g>

                {/* Nodes with pulsing highlights */}
                <g fill="#14b8a6">
                  <circle cx="100" cy="100" r="6" fill="url(#tealGradient)" className="animate-pulse" />
                  
                  <circle cx="60" cy="70" r="4" fill="#06b6d4" />
                  <circle cx="60" cy="70" r="8" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.5" className="animate-ping" />
                  
                  <circle cx="140" cy="70" r="4" fill="#14b8a6" />
                  
                  <circle cx="60" cy="130" r="4" fill="#14b8a6" />
                  
                  <circle cx="140" cy="130" r="4" fill="#06b6d4" />
                  <circle cx="140" cy="130" r="8" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.5" className="animate-ping" />
                  
                  <circle cx="100" cy="52" r="3" fill="#ffffff" opacity="0.8" />
                  <circle cx="100" cy="148" r="3" fill="#ffffff" opacity="0.8" />
                </g>

                {/* Definitions for Gradients */}
                <defs>
                  <linearGradient id="tealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                  <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
