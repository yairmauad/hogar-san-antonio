'use client'

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function NewResidentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: any) {
    e.preventDefault()
    setLoading(true)

    const data = {
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      dni: e.target.dni.value,
      birthDate: e.target.birthDate.value,
      sex: e.target.sex.value,
      familyContact: e.target.familyContact.value,
      dependency: e.target.dependency.value,
    }

    await fetch("/api/residents", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" }
    })

    router.push("/residents")
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Nuevo Residente</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input name="firstName" placeholder="Nombre" className="border p-2 w-full" required />
        <input name="lastName" placeholder="Apellido" className="border p-2 w-full" required />
        <input name="dni" placeholder="DNI" className="border p-2 w-full" required />
        <input type="date" name="birthDate" className="border p-2 w-full" required />

        <select name="sex" className="border p-2 w-full" required>
          <option value="">Sexo</option>
          <option value="M">Masculino</option>
          <option value="F">Femenino</option>
          <option value="Otro">Otro</option>
        </select>

        <input name="familyContact" placeholder="Contacto Familiar" className="border p-2 w-full" required />

        <select name="dependency" className="border p-2 w-full" required>
          <option value="">Dependencia</option>
          <option value="autonomo">Autónomo</option>
          <option value="parcial">Parcial</option>
          <option value="total">Total</option>
        </select>

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          {loading ? "Guardando..." : "Guardar"}
        </button>

      </form>
    </div>
  )
}