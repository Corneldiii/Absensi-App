import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/navbar"

export const metadata: Metadata = {
  title: "Absensi App",
  description: "Sistem absensi barcode",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-[#0a0a0f]">
        {children}
        <Navbar />
      </body>
    </html>
  )
}