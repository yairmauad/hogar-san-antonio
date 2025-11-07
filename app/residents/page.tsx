import React from "react"
import Link from "next/link"

async function getResidents() {
  const res = await fetch("http://localhost:3000/api/residents", { cache: "no-cache" })
  return res.json()
}

export default async function ResidentsPage() {
  const residents = await getResidents()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Residentes</h1>

        <Link href="/residents/new" className="bg-blue-600 text-white px-4 py-2 rounded">
          + Nuevo Residente
        </Link>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">DNI</th>
            <th className="p-2 border">Contacto Familiar</th>
            <th className="p-2 border"></th>
          </tr>
        </thead>
        <tbody>
          {residents.map((r: any) => (
            <tr key={r.id}>
              <td className="p-2 border">{r.lastName}, {r.firstName}</td>
              <td className="p-2 border">{r.dni}</td>
              <td className="p-2 border">{r.familyContact}</td>
              <td className="p-2 border text-center">
                <Link className="text-blue-600 underline" href={`/residents/${r.id}`}>
                  Ver
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}