import { PrismaClient } from "@prisma/client"
import { NextResponse } from "next/server"

const prisma = new PrismaClient()

// Crear registro de signos vitales
export async function POST(req: Request) {
  try {
    const data = await req.json()
    const vital = await prisma.vital.create({ data })
    return NextResponse.json({ ok: true, vital })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Error creating vital" }, { status: 500 })
  }
}

// Listar signos vitales (todos o por residente)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const residentId = searchParams.get("residentId")

  const vitals = residentId
    ? await prisma.vital.findMany({
        where: { residentId },
        orderBy: { date: "desc" },
      })
    : await prisma.vital.findMany()

  return NextResponse.json(vitals)
}
