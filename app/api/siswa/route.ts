import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import QRCode from "qrcode"
import path from "path"
import fs from "fs/promises"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const nim = searchParams.get("nim")

  const siswa = await prisma.siswa.findMany({
    where: nim ? { nim } : undefined
  })

  return NextResponse.json(siswa)
}

export async function POST(request: Request) {
  const data = await request.json()

  const fileName = `${data.nim}.png`
  const filePath = path.join(process.cwd(), "public", "qrcodes", fileName)
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await QRCode.toFile(filePath, JSON.stringify({ nama: data.nama, nim: data.nim, kelas: data.kelas }))

  const createSiswa = await prisma.siswa.create({
    data: {
      nama: data.nama, 
      nim: data.nim, 
      kelas: data.kelas,
      qrPath : `/qrcodes/${fileName}`
    }
  })


  return NextResponse.json(createSiswa)
}