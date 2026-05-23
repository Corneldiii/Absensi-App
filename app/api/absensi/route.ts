import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { Status } from "@/lib/generated/prisma/client"

export async function POST
    (
        request: Request
    ) {
    const data = await request.json()
    const date = new Date().getHours()
    let status: Status = Status.HADIR
    if (date >= 7) status = Status.TERLAMBAT
    const createAbsen = await prisma.absensi.create({
        data: { siswaId: data.id, status: status }
    })

    return NextResponse.json(createAbsen)
}


export async function GET(
    request: Request
) {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    const getAbsensi = await prisma.absensi.findMany({
        where: status ? { status: status as Status } : undefined,
        include: {
            siswa: true
        }
    })

    return NextResponse.json(getAbsensi)
}
