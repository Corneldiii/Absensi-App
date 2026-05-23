"use client"

import { useEffect, useState } from "react"
import { Download, CheckCircle, Clock, XCircle, Users, GraduationCap, BookOpen, Calendar } from "lucide-react"
import * as XLSX from "xlsx"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

type Absensi = {
  id: string
  status: "HADIR" | "TERLAMBAT" | "ALPHA"
  createdAt: string
  siswa: { nama: string; nim: string; kelas: string }
}

export default function DashboardPage() {
  const [absensi, setAbsensi] = useState<Absensi[]>([])
  const [filter, setFilter] = useState<string>("SEMUA")
  const [loading, setLoading] = useState(true)

  const fetchAbsensi = async () => {
    const res = await fetch("/api/absensi")
    const data = await res.json()
    setAbsensi(data)
    setLoading(false)
  }

  useEffect(() => { fetchAbsensi() }, [])

  const hadir = absensi.filter((a) => a.status === "HADIR").length
  const terlambat = absensi.filter((a) => a.status === "TERLAMBAT").length
  const alpha = absensi.filter((a) => a.status === "ALPHA").length
  const total = absensi.length
  const hadirPct = total > 0 ? Math.round((hadir / total) * 100) : 0

  const filtered = filter === "SEMUA" ? absensi : absensi.filter((a) => a.status === filter)

  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })

  const exportExcel = () => {
    const rows = filtered.map((a) => ({
      Nama: a.siswa.nama,
      NIM: a.siswa.nim,
      Kelas: a.siswa.kelas,
      Status: a.status,
      Waktu: new Date(a.createdAt).toLocaleString("id-ID"),
    }))
    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Absensi")
    XLSX.writeFile(wb, "rekap-absensi.xlsx")
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(14)
    doc.text("Rekap Absensi", 14, 15)
    autoTable(doc, {
      startY: 22,
      head: [["Nama", "NIM", "Kelas", "Status", "Waktu"]],
      body: filtered.map((a) => [
        a.siswa.nama,
        a.siswa.nim,
        a.siswa.kelas,
        a.status,
        new Date(a.createdAt).toLocaleString("id-ID"),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 64, 175] },
    })
    doc.save("rekap-absensi.pdf")
  }

  const statusConfig = {
    HADIR: {
      icon: CheckCircle,
      color: "text-emerald-700",
      bg: "bg-emerald-50 border-emerald-200",
      badge: "bg-emerald-100 text-emerald-700 border border-emerald-200",
      dot: "bg-emerald-500",
    },
    TERLAMBAT: {
      icon: Clock,
      color: "text-amber-700",
      bg: "bg-amber-50 border-amber-200",
      badge: "bg-amber-100 text-amber-700 border border-amber-200",
      dot: "bg-amber-500",
    },
    ALPHA: {
      icon: XCircle,
      color: "text-red-700",
      bg: "bg-red-50 border-red-200",
      badge: "bg-red-100 text-red-700 border border-red-200",
      dot: "bg-red-500",
    },
  }

  return (
    <div className="min-h-screen pb-28" style={{ background: "#f0f4ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 60%, #2563eb 100%)" }} className="px-6 pt-10 pb-16 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute top-4 right-16 w-20 h-20 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute -bottom-4 left-1/3 w-32 h-32 rounded-full opacity-5" style={{ background: "white" }} />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* School badge */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="text-blue-200 text-xs font-semibold tracking-widest uppercase">Sistem Absensi Sekolah</span>
          </div>

          <h1 className="text-white text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            Rekap Kehadiran
          </h1>
          <div className="flex items-center gap-1.5 text-blue-200 text-sm mt-2">
            <Calendar size={13} />
            <span>{today}</span>
          </div>

          {/* Attendance rate */}
          <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 inline-flex items-center gap-4">
            <div>
              <p className="text-blue-200 text-xs font-medium">Tingkat Kehadiran</p>
              <p className="text-white text-3xl font-bold">{hadirPct}<span className="text-lg text-blue-200">%</span></p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="flex-1 min-w-[120px]">
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${hadirPct}%`, background: "linear-gradient(90deg, #34d399, #10b981)" }}
                />
              </div>
              <p className="text-blue-200 text-xs mt-1">{hadir} dari {total} siswa hadir</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats cards — overlapping header */}
      <div className="max-w-4xl mx-auto px-6 -mt-6 relative z-20">
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total", value: total, icon: Users, color: "text-blue-600", bg: "bg-white border-blue-100", iconBg: "bg-blue-50" },
            { label: "Hadir", value: hadir, icon: CheckCircle, color: "text-emerald-600", bg: "bg-white border-emerald-100", iconBg: "bg-emerald-50" },
            { label: "Terlambat", value: terlambat, icon: Clock, color: "text-amber-600", bg: "bg-white border-amber-100", iconBg: "bg-amber-50" },
            { label: "Alpha", value: alpha, icon: XCircle, color: "text-red-600", bg: "bg-white border-red-100", iconBg: "bg-red-50" },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-2xl border p-4 shadow-sm ${stat.bg}`}>
              <div className={`w-8 h-8 rounded-xl ${stat.iconBg} flex items-center justify-center mb-3`}>
                <stat.icon size={15} className={stat.color} />
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-gray-400 text-xs mt-0.5 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-6 mt-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <BookOpen size={13} className="text-white" />
            </div>
            <span className="font-semibold text-gray-700 text-sm">Data Absensi</span>
          </div>

          <div className="flex gap-2">
            <button onClick={exportExcel} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-700 text-xs font-medium transition-all shadow-sm">
              <Download size={13} />
              Excel
            </button>
            <button onClick={exportPDF} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-md shadow-blue-200">
              <Download size={13} />
              PDF
            </button>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 mb-4">
          {["SEMUA", "HADIR", "TERLAMBAT", "ALPHA"].map((f) => {
            const colors: Record<string, string> = {
              SEMUA: filter === f ? "bg-blue-600 text-white border-blue-600" : "bg-white border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600",
              HADIR: filter === f ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600",
              TERLAMBAT: filter === f ? "bg-amber-500 text-white border-amber-500" : "bg-white border-gray-200 text-gray-500 hover:border-amber-300 hover:text-amber-600",
              ALPHA: filter === f ? "bg-red-600 text-white border-red-600" : "bg-white border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-600",
            }
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all shadow-sm ${colors[f]}`}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm">
          {/* Table header stripe */}
          <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #1e40af, #2563eb, #3b82f6)" }} />

          {loading ? (
            <div className="p-12 text-center text-gray-400 text-sm">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Memuat data...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center">
              <GraduationCap size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Tidak ada data absensi</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs text-gray-400 font-semibold tracking-wider uppercase">Siswa</th>
                  <th className="text-left px-5 py-3 text-xs text-gray-400 font-semibold tracking-wider uppercase">Kelas</th>
                  <th className="text-left px-5 py-3 text-xs text-gray-400 font-semibold tracking-wider uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs text-gray-400 font-semibold tracking-wider uppercase">Waktu</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => {
                  const cfg = statusConfig[a.status]
                  return (
                    <tr
                      key={a.id}
                      className={`border-b border-gray-50 hover:bg-blue-50/30 transition-colors ${i === filtered.length - 1 ? "border-0" : ""}`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
                            {a.siswa.nama.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{a.siswa.nama}</p>
                            <p className="text-gray-400 text-xs font-mono">{a.siswa.nim}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">{a.siswa.kelas}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${cfg.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {a.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-sm">
                        {new Date(a.createdAt).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>

        <p className="text-gray-400 text-xs mt-3 text-right">{filtered.length} record ditampilkan</p>
      </div>
    </div>
  )
}