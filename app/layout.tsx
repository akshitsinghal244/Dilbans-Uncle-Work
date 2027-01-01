import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Pandher Orthopaedics",
  description: "The website for Dr Pandher",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}

        {/* Floating Leave a Review Button */}
        <a
          href="https://www.google.com/maps/place/Dr+Pandher+Dilbans+Singh/@31.4721577,75.4089635,17z/data=!4m8!3m7!1s0x391a4b91a1e3f9e7:0xb8b873567bf55a8e!8m2!3d31.4721577!4d75.4089635!9m1!1b1!16s%2Fg%2F11n4vwtfnq!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="
            fixed bottom-6 right-6 z-50
            bg-primary text-primary-foreground
            px-5 py-3 rounded-full
            shadow-lg
            transition-transform transition-colors
            hover:scale-105 hover:bg-primary/90
            focus:outline-none
          "
        >
          ⭐ Leave a Review
        </a>

        <Analytics />
      </body>
    </html>
  )
}
