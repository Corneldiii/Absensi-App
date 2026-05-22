import Link from "next/link"
import { Scan, Users, BarChart3, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-violet-600/5 blur-[80px] pointer-events-none" />

      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/40 mb-8 tracking-widest uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Sistem Absensi Aktif
      </div>

      {/* Hero */}
      <div className="text-center mb-14 max-w-sm">
        <h1
          className="text-5xl font-bold leading-tight mb-4"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          Absensi
          <br />
          <span className="italic text-white/30">Barcode</span>
        </h1>
        <p className="text-white/40 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Catat kehadiran siswa secara cepat dan akurat menggunakan teknologi scan barcode.
        </p>
      </div>

      {/* Nav Cards */}
      <div className="w-full max-w-sm space-y-3">
        <Link
          href="/scan"
          className="group flex items-center justify-between bg-indigo-600 hover:bg-indigo-500 rounded-2xl px-5 py-4 transition-all duration-200 shadow-xl shadow-indigo-500/20"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Scan size={16} />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Scan Barcode</p>
              <p className="text-indigo-200/60 text-xs">Catat kehadiran siswa</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-white/50 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <Link
          href="/siswa"
          className="group flex items-center justify-between bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-white/20 rounded-2xl px-5 py-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Users size={16} className="text-white/50" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Data Siswa</p>
              <p className="text-white/30 text-xs">Kelola daftar siswa</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          href="/dashboard"
          className="group flex items-center justify-between bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-white/20 rounded-2xl px-5 py-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <BarChart3 size={16} className="text-white/50" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Dashboard</p>
              <p className="text-white/30 text-xs">Rekap & laporan absensi</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all" />
        </Link>
      </div>

      {/* Footer */}
      <p className="text-white/15 text-xs mt-14" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        Absensi App · {new Date().getFullYear()}
      </p>
    </div>
  )
}