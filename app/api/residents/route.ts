import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET - listar todos los residentes
export async function GET() {
  try {
    const residents = await prisma.resident.findMany({
      orderBy: { apellido: "asc" },
    })
    return NextResponse.json(residents)
  } catch (error) {
    console.error("Error al obtener residentes:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

// POST - crear un nuevo residente
export async function POST(req: Request) {
  try {
    const data = await req.json()

    const newResident = await prisma.resident.create({
      data: {
        nombre: data.nombre,
        apellido: data.apellido,
        dni: data.dni,
        fechaNacimiento: new Date(data.fechaNacimiento),
        sexo: data.sexo,
        contactoFamiliar: data.contactoFamiliar,
        dependencia: data.dependencia,
      },
    })

    return NextResponse.json(newResident, { status: 201 })
  } catch (error) {
    console.error("Error al crear residente:", error)
    return NextResponse.json({ error: "Error al crear residente" }, { status: 500 })
  }
}
