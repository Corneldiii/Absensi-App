import prisma from "@/lib/prisma"
import { request } from "http"
import { NextResponse } from "next/server"

export async function GET() {
  const siswa = await prisma.siswa.findMany()
  return NextResponse.json(siswa)
}

export async function POST(request: Request){
    const data = await request.json()
    const createSiswa = await prisma.siswa.create({ data: { nama: data.nama, nim : data.nim , kelas : data.kelas} })
    return NextResponse.json(createSiswa)
}