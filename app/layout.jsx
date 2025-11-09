import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geistSans = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata = {
  title: "MemorEase - Personalized Gifts Marketplace",
  description: "Connect with talented artists and discover unique personalized gifts",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={_geistSans.className}>{children}</body>
    </html>
  )
}
