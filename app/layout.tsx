import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Poppins } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _poppins = Poppins({ weight: ["400", "500", "600", "700", "800"], subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PTSD DETECTOR - PTSD Detection System",
  description: "Early detection for PTSD through AI-powered text analysis",
  generator: "v0.app",
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_poppins.className} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
