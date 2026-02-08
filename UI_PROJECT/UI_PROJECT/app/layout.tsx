import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Noto_Sans_Devanagari } from "next/font/google"

import "./globals.css"
import { LanguageProvider } from "@/lib/i18n"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "JNMCH Sahayak - Digital Healthcare Platform",
  description:
    "High-security digital healthcare access platform for Jawaharlal Nehru Medical College Hospital, AMU. OPD tokens, emergency access, reports, and more.",
  keywords: ["JNMCH", "AMU", "healthcare", "hospital", "OPD", "emergency"],
}

export const viewport: Viewport = {
  themeColor: "#001F3F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${devanagari.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  )
}
