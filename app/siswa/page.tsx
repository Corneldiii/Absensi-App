"use client"

import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, X, Users, QrCode, GraduationCap, ArrowLeft } from "lucide-react"

type Siswa = {
  id: string
  nama: string
  nim: string
  kelas: string
  createdAt: string
}

type FormData = { nama: string; nim: string; kelas: string }

export default function SiswaPage() {
  const [siswa, setSiswa] = useState<Siswa[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editTarget, setEditTarget] = useState<Siswa | null>(null)
  const [form, setForm] = useState<FormData>({ nama: "", nim: "", kelas: "" })
  const [submitting, setSubmitting] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchSiswa = async () => {
    try {
      const res = await fetch("/api/siswa")
      const data = await res.json()
      setSiswa(data)
    } catch (e) {
      console.error("Gagal memuat data siswa", e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchSiswa() }, [])

  const openAdd = () => {
    setEditTarget(null)
    setForm({ nama: "", nim: "", kelas: "" })
    setShowModal(true)
  }

  const openEdit = (s: Siswa) => {
    setEditTarget(s)
    setForm({ nama: s.nama, nim: s.nim, kelas: s.kelas })
    setShowModal(true)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      if (editTarget) {
        await fetch(`/api/siswa/${editTarget.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        })
      } else {
        await fetch("/api/siswa", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        })
      }
      setShowModal(false)
      fetchSiswa()
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/siswa/${id}`, { method: "DELETE" })
      setDeleteId(null)
      fetchSiswa()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="min-h-screen pb-28" style={{ background: "#f0f4ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Header — Mengikuti tema Royal Blue dari Rekap Page */}
      <div style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 60%, #2563eb 100%)" }} className="px-6 pt-10 pb-16 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute top-4 right-16 w-20 h-20 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute -bottom-4 left-1/3 w-32 h-32 rounded-full opacity-5" style={{ background: "white" }} />

        <div className="max-w-4xl mx-auto relative z-10 flex items-end justify-between">
          <div>
            {/* School badge */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <GraduationCap size={16} className="text-white" />
              </div>
              <span className="text-blue-200 text-xs font-semibold tracking-widest uppercase">Sistem Absensi Sekolah</span>
            </div>

            <h1 className="text-white text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              Manajemen Data Siswa
            </h1>
            <p className="text-blue-200 text-xs mt-1.5 font-medium flex items-center gap-1">
              <Users size={12} /> Total Terdaftar: {siswa.length} Siswa
            </p>
          </div>

          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 text-blue-900 text-xs font-bold transition-all shadow-lg shadow-black/10"
          >
            <Plus size={14} />
            Tambah Siswa
          </button>
        </div>
      </div>

      {/* Main Content — Overlapping Layout */}
      <div className="max-w-4xl mx-auto px-6 -mt-6 relative z-20">
        <div className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-md">
          {/* Decorative Top Stripe */}
          <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #1e40af, #2563eb, #3b82f6)" }} />

          {loading ? (
            <div className="p-12 text-center text-gray-400 text-sm">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Memuat basis data siswa...
            </div>
          ) : siswa.length === 0 ? (
            <div className="p-12 text-center">
              <QrCode size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm font-medium">Belum ada registrasi data siswa</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3.5 text-xs text-gray-400 font-semibold tracking-wider uppercase">Siswa</th>
                  <th className="text-left px-5 py-3.5 text-xs text-gray-400 font-semibold tracking-wider uppercase">Kelas</th>
                  <th className="text-left px-5 py-3.5 text-xs text-gray-400 font-semibold tracking-wider uppercase">Tanggal Masuk</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {siswa.map((s, i) => (
                  <tr 
                    key={s.id} 
                    className={`border-b border-gray-50 hover:bg-blue-50/30 transition-colors ${i === siswa.length - 1 ? "border-0" : ""}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
                          {s.nama.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">{s.nama}</p>
                          <p className="text-gray-400 text-xs font-mono">{s.nim}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                        {s.kelas}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-400 text-sm">
                      {new Date(s.createdAt).toLocaleDateString("id-ID", { dateStyle: "medium" })}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 justify-end">
                        <button 
                          onClick={() => openEdit(s)} 
                          className="p-2 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-400 hover:text-blue-600 transition-all shadow-sm"
                        >
                          <Pencil size={13} />
                        </button>
                        <button 
                          onClick={() => setDeleteId(s.id)} 
                          className="p-2 rounded-xl border border-red-500/10 bg-white hover:bg-red-50 text-gray-400 hover:text-red-600 transition-all shadow-sm"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal Form Tambah / Edit Siswa */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 w-full max-w-md shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-gray-800 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {editTarget ? "Edit Detail Siswa" : "Registrasi Siswa Baru"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4">
              {(["nama", "nim", "kelas"] as const).map((field) => (
                <div key={field}>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                    {field === "nama" ? "Nama Lengkap" : field.toUpperCase()}
                  </label>
                  <input
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400/70 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all"
                    placeholder={`Masukkan ${field} siswa`}
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowModal(false)} 
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm font-medium transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting || !form.nama || !form.nim || !form.kelas}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all shadow-md shadow-blue-200 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? "Menyimpan..." : "Simpan Data"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Dialog Konfirmasi Hapus */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 w-full max-w-sm text-center shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={20} className="text-red-600" />
            </div>
            <h2 className="font-bold text-gray-800 mb-2 text-lg">Hapus Rekam Siswa?</h2>
            <p className="text-gray-400 text-sm mb-6 px-2">Data profil siswa serta seluruh catatan log absensi terkait akan dihapus secara permanen dari server.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setDeleteId(null)} 
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm font-medium transition-all"
              >
                Batal
              </button>
              <button 
                onClick={() => handleDelete(deleteId)} 
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all shadow-md shadow-red-200"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}