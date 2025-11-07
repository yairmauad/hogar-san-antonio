'use client'

import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function VitalPage() {
  const { id } = useParams()
  const router = useRouter()
  const [vitals, setVitals] = useState([])

  async function handleSubmit(e: any) {
    e.preventDefault()

    const data = {
      residentId: id,
      temperatura: parseFloat(e.target.temperatura.value),
      presionSistolica: parseInt(e.target.presionSistolica.value),
      presionDiastolica: parseInt(e.target.presionDiastolica.value),
      frecuenciaCardiaca: parseInt(e.target.frecuenciaCardiaca.value),
      saturacion: parseInt(e.target.saturacion.value),
      observaciones: e.target.observaciones.value,
    }

    await fetch("/api/vitals", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    })

    e.target.reset()
    loadVitals()
  }

async function loadVitals() {
  try {
    const res = await fetch(`/api/vitals?residentId=${id}`)
    if (!res.ok) {
      console.error("Error cargando vitals:", res.status)
      setVitals([])
      return
    }

    const text = await res.text()
    const data = text ? JSON.parse(text) : []
    setVitals(data)
  } catch (error) {
    console.error("Error al cargar los signos vitales:", error)
    setVitals([])
  }
}

  useEffect(() => { loadVitals() }, [id])

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" })
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Signos Vitales</h1>

      {/* Formulario de carga */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2 mb-6">
        <input name="temperatura" placeholder="Temperatura (°C)" className="border p-2" required />
        <input name="presionSistolica" placeholder="Presión Sistólica" className="border p-2" required />
        <input name="presionDiastolica" placeholder="Presión Diastólica" className="border p-2" required />
        <input name="frecuenciaCardiaca" placeholder="Frecuencia (bpm)" className="border p-2" required />
        <input name="saturacion" placeholder="Saturación (%)" className="border p-2" required />
        <input name="observaciones" placeholder="Observaciones" className="border p-2 col-span-2" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded col-span-2">Guardar</button>
      </form>

      {/* Tabla de registros */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Fecha</th>
            <th className="p-2 border">Temp</th>
            <th className="p-2 border">TA</th>
            <th className="p-2 border">FC</th>
            <th className="p-2 border">Sat</th>
            <th className="p-2 border">Obs</th>
          </tr>
        </thead>
        <tbody>
          {vitals.map((v: any) => (
            <tr key={v.id}>
              <td className="p-2 border">{new Date(v.date).toLocaleString()}</td>
              <td className="p-2 border">{v.temperatura}°</td>
              <td className="p-2 border">{v.presionSistolica}/{v.presionDiastolica}</td>
              <td className="p-2 border">{v.frecuenciaCardiaca}</td>
              <td className="p-2 border">{v.saturacion}%</td>
              <td className="p-2 border">{v.observaciones}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📈 Gráfico de evolución */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-2">Gráfico de evolución</h2>
        <div className="w-full h-80 border rounded-lg p-2 bg-white">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={vitals}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={formatDate} />
              <YAxis />
              <Tooltip labelFormatter={formatDate} />
              <Legend />
              <Line type="monotone" dataKey="temperatura" name="Temperatura °C" stroke="#e11d48" strokeWidth={2} />
              <Line type="monotone" dataKey="frecuenciaCardiaca" name="Frecuencia (bpm)" stroke="#2563eb" strokeWidth={2} />
              <Line type="monotone" dataKey="saturacion" name="Saturación (%)" stroke="#16a34a" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

