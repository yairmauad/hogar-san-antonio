import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Cargando datos de ejemplo...")

  // Borra cualquier dato previo (por si lo corrés más de una vez)
  await prisma.vital.deleteMany()
  await prisma.medicationAssignment.deleteMany()
  await prisma.resident.deleteMany()

  // Crear residentes de ejemplo
  await prisma.resident.createMany({
    data: [
      {
        firstName: "Ana",
        lastName: "Gómez",
        dni: "30123456",
        birthDate: new Date("1940-04-12"),
        sex: "F",
        familyContact: "María Gómez - hija",
        dependency: "parcial",
      },
      {
        firstName: "Carlos",
        lastName: "Pérez",
        dni: "28987654",
        birthDate: new Date("1938-07-25"),
        sex: "M",
        familyContact: "Juan Pérez - hijo",
        dependency: "total",
      },
      {
        firstName: "Rosa",
        lastName: "Martínez",
        dni: "33111222",
        birthDate: new Date("1950-10-01"),
        sex: "F",
        familyContact: "Sergio Martínez - hermano",
        dependency: "autonomo",
      },
    ],
  })

  console.log("✅ Residentes cargados correctamente")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
