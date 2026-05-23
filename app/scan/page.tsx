"use client"

import { useEffect, useRef, useState } from "react"
import { BrowserMultiFormatReader, IScannerControls } from "@zxing/browser"
import { CheckCircle, XCircle, Clock, Scan, GraduationCap, Calendar, Video, VideoOff } from "lucide-react"

type ResultScan = {
  nama: string
  nim: string
  kelas: string
  status: "HADIR" | "TERLAMBAT" | "ALPHA"
} | null

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<ResultScan>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const readerRef = useRef<BrowserMultiFormatReader | null>(null)
  const controlsRef = useRef<IScannerControls | null>(null)

  const startScan = async () => {
    setScanning(true)
    setResult(null)
    setError(null)

    const reader = new BrowserMultiFormatReader()
    readerRef.current = reader

    try {
      const controls = await reader.decodeFromVideoDevice(undefined, videoRef.current!, async (res) => {
        if (res) {
          const raw = res.getText()
          let nim = raw

          // Amankan parser JSON jika data QR berbentuk JSON objek, jika plain text NIM langsung bypass
          try {
            if (raw.startsWith("{") && raw.endsWith("}")) {
              const parsed = JSON.parse(raw)
              nim = parsed.nim || raw
            }
          } catch (jsonErr) {
            console.warn("Membaca teks non-JSON, menggunakan raw string data.")
          }

          // Hentikan kamera segera setelah data barcode/QR sukses terekam
          if (controlsRef.current) {
            controlsRef.current.stop()
            controlsRef.current = null
          }

          setScanning(false)
          await handleAbsen(nim)
        }
      })

      controlsRef.current = controls
    } catch (e) {
      setError("Kamera tidak dapat diakses atau izin ditolak")
      setScanning(false)
    }
  }

  const stopScan = () => {
    if (controlsRef.current) {
      controlsRef.current.stop()
      controlsRef.current = null
    }
    setScanning(false)
  }

  const handleAbsen = async (nim: string) => {
    setLoading(true)
    setError(null)
    try {
      const resSiswa = await fetch(`/api/siswa?nim=${nim}`)
      const siswa = await resSiswa.json()

      if (!siswa || siswa.length === 0) {
        setError("Siswa tidak ditemukan atau NIM tidak terdaftar")
        setLoading(false)
        return
      }

      const resAbsen = await fetch("/api/absensi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: siswa[0].id }),
      })

      const absen = await resAbsen.json()

      setResult({
        nama: siswa[0].nama,
        nim: siswa[0].nim,
        kelas: siswa[0].kelas,
        status: absen.status,
      })
    } catch (e) {
      setError("Gagal menghubungkan ke server absensi")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop()
      }
    }
  }, [])

  const statusConfig = {
    HADIR: { 
      icon: CheckCircle, 
      color: "text-emerald-700", 
      bg: "bg-emerald-50 border-emerald-200 shadow-emerald-100/50", 
      badge: "bg-emerald-100 text-emerald-700 border border-emerald-200",
      dot: "bg-emerald-500",
      label: "Hadir" 
    },
    TERLAMBAT: { 
      icon: Clock, 
      color: "text-amber-700", 
      bg: "bg-amber-50 border-amber-200 shadow-amber-100/50", 
      badge: "bg-amber-100 text-amber-700 border border-amber-200",
      dot: "bg-amber-500",
      label: "Terlambat" 
    },
    ALPHA: { 
      icon: XCircle, 
      color: "text-red-700", 
      bg: "bg-red-50 border-red-200 shadow-red-100/50", 
      badge: "bg-red-100 text-red-700 border border-red-200",
      dot: "bg-red-500",
      label: "Alpha" 
    },
  }

  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })

  return (
    <div className="min-h-screen pb-28" style={{ background: "#f0f4ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Header — Royal Blue Gradient Theme */}
      <div style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 60%, #2563eb 100%)" }} className="px-6 pt-10 pb-20 relative overflow-hidden">
        {/* Decorative background vectors */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute top-4 right-16 w-20 h-20 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute -bottom-4 left-1/3 w-32 h-32 rounded-full opacity-5" style={{ background: "white" }} />

        <div className="max-w-4xl mx-auto relative z-10 text-center md:text-left">
          {/* Badge */}
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="text-blue-200 text-xs font-semibold tracking-widest uppercase">Gerbang Scanner Presensi</span>
          </div>

          <h1 className="text-white text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            Scan Kartu Pelajar
          </h1>
          <div className="flex items-center justify-center md:justify-start gap-1.5 text-blue-200 text-xs md:text-sm mt-2">
            <Calendar size={13} />
            <span>{today}</span>
          </div>
        </div>
      </div>

      {/* Main Container — Overlapping Effect Layout */}
      <div className="max-w-md mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl flex flex-col items-center">
          
          {/* Scanner Box Viewport */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-50 border-2 border-gray-100 shadow-inner group">
            <video ref={videoRef} className="w-full h-full object-cover" />

            {/* Viewport Overlay Saat Kamera Mati */}
            {!scanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/40 backdrop-blur-md transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg text-slate-400 group-hover:scale-105 transition-transform duration-300">
                  <VideoOff size={26} />
                </div>
                <p className="text-white font-semibold text-sm drop-shadow-sm">Kamera Belum Aktif</p>
                <p className="text-white/70 text-xs px-8 text-center">Tekan tombol di bawah untuk mulai memindai barcode siswa</p>
              </div>
            )}

            {/* Dekorasi Animasi Frame Target Scan (Hanya Muncul Saat Kamera Aktif) */}
            {scanning && (
              <>
                <div className="absolute top-5 left-5 w-8 h-8 border-t-4 border-l-4 border-blue-600 rounded-tl-md" />
                <div className="absolute top-5 right-5 w-8 h-8 border-t-4 border-r-4 border-blue-600 rounded-tr-md" />
                <div className="absolute bottom-5 left-5 w-8 h-8 border-b-4 border-l-4 border-blue-600 rounded-bl-md" />
                <div className="absolute bottom-5 right-5 w-8 h-8 border-b-4 border-r-4 border-blue-600 rounded-br-md" />
                
                {/* Laser Tracking Line */}
                <div className="absolute left-5 right-5 h-0.5 bg-blue-500 shadow-md shadow-blue-400 w-[calc(100%-40px)] animate-bounce top-1/2" />
                
                {/* Live Indicator Pulse */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white">LIVE</span>
                </div>
              </>
            )}
          </div>

          {/* Action Trigger Button */}
          <button
            onClick={scanning ? stopScan : startScan}
            disabled={loading}
            className={`mt-6 w-full py-3.5 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 shadow-md ${
              scanning
                ? "bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 shadow-red-100"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Memproses Presensi...
              </span>
            ) : scanning ? (
              "Hentikan Kamera"
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Video size={16} /> Mulai Ambil Absen
              </span>
            )}
          </button>
        </div>

        {/* Dynamic State Feedback: Result Banner */}
        {result && (
          <div className={`mt-6 w-full rounded-3xl border p-5 shadow-lg ${statusConfig[result.status].bg} transition-all duration-500 animate-in fade-in slide-in-from-bottom-3`}>
            <div className="flex items-center justify-between mb-4 border-b border-gray-200/40 pb-3">
              <div className="flex items-center gap-2">
                {(() => {
                  const Icon = statusConfig[result.status].icon
                  return <Icon size={18} className={statusConfig[result.status].color} />
                })()}
                <span className={`font-bold text-sm ${statusConfig[result.status].color}`}>
                  Presensi Tercatat
                </span>
              </div>
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${statusConfig[result.status].badge}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[result.status].dot}`} />
                {statusConfig[result.status].label}
              </span>
            </div>
            
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-base shadow-md shadow-blue-200">
                {result.nama.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-gray-800 font-bold text-base leading-tight">{result.nama}</p>
                <p className="text-gray-400 font-mono text-xs mt-1">{result.nim} · Kelas {result.kelas}</p>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic State Feedback: Error Banner */}
        {error && (
          <div className="mt-6 w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-red-600 text-xs font-semibold text-center shadow-md shadow-red-100/50 animate-in fade-in zoom-in-95">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}