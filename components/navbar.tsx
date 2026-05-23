"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Scan, Users, BarChart3 } from "lucide-react"

const navItems = [
  { href: "/scan", label: "Scan", icon: Scan },
  { href: "/siswa", label: "Siswa", icon: Users },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 bg-[#111118]/90 backdrop-blur-xl border border-white/10 rounded-2xl px-2 py-2 shadow-xl shadow-black/40">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                  : "text-white/40 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={16} />
              <span className={active ? "block" : "hidden sm:block"}>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}