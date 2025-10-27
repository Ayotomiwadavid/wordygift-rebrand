import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { WordyGiftProvider } from "@/context/WordyGiftContext"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "WordyGift - The Birthday Gift That Lasts All Year",
  description: "A one-time £5 gift that delivers monthly personalized AI messages for 12 months",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <WordyGiftProvider>{children}</WordyGiftProvider>
      </body>
    </html>
  )
}
