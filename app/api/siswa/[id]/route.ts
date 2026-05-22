import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET
    (
        request: Request,
        { params }: { params: { id: string } }
    ) {
    const siswa = await prisma.siswa.findUnique({
        where: { id: params.id }
    })
    return NextResponse.json(siswa)
}


export async function PATCH
    (
        request: Request,
        { params }: { params: { id: string } }
    ) {
    const data = await request.json()
    const updateSiswa = await prisma.siswa.update({
        where: { id: params.id },
        data: { nama: data.nama, nim: data.nim, kelas: data.kelas }
    })
    return NextResponse.json(updateSiswa)
}


export async function DELETE
    (
        request: Request,
        { params }: { params: { id: string } }
    ) {
    const deleteSiswa = await prisma.siswa.delete({
        where: { id: params.id }
    })

    return NextResponse.json({ message: "Siswa berhasil dihapus" })

}