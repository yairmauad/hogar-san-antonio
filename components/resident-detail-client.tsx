"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Home, Calendar } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type Medication = {
  name: string
  dosage: string
  frequency: string
  time: string
}

type Vital = {
  date: string
  bloodPressure: string
  heartRate: string
  temperature: string
  glucose: string
}

type Props = {
  id: string
  children?: React.ReactNode
  medications?: Medication[]
  vitals?: Vital[]
}

export function ResidentDetailClient({ id, children, medications, vitals }: Props) {
  const router = useRouter()
  const [showAddMedication, setShowAddMedication] = useState(false)
  const [showAddVital, setShowAddVital] = useState(false)

  // Header navigation
  if (children) {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => router.back()} className="bg-transparent">
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" asChild className="bg-transparent">
            <Link href="/dashboard">
              <Home className="w-4 h-4" />
            </Link>
          </Button>
        </div>
        {children}
      </div>
    )
  }

  // Medications section
  if (medications) {
    return (
      <div className="space-y-3">
        <div className="flex justify-end">
          <Button onClick={() => setShowAddMedication(!showAddMedication)}>
            {showAddMedication ? "Cancelar" : "Agregar Medicamento"}
          </Button>
        </div>

        {showAddMedication && (
          <div className="p-4 border-2 border-dashed rounded-lg space-y-4 bg-muted/50">
            <h4 className="font-semibold">Nuevo Medicamento</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre del Medicamento</label>
                <input type="text" placeholder="Ej: Paracetamol" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Dosis</label>
                <input type="text" placeholder="Ej: 500mg" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Frecuencia</label>
                <select className="w-full px-3 py-2 border rounded-lg">
                  <option>1 vez al día</option>
                  <option>2 veces al día</option>
                  <option>3 veces al día</option>
                  <option>Cada 4 horas</option>
                  <option>Cada 6 horas</option>
                  <option>Cada 8 horas</option>
                  <option>Cada 12 horas</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Horarios</label>
                <input type="text" placeholder="Ej: 08:00, 20:00" className="w-full px-3 py-2 border rounded-lg" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Notas (opcional)</label>
              <textarea
                placeholder="Instrucciones especiales, efectos secundarios a vigilar, etc."
                className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
              />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Guardar Medicamento</Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowAddMedication(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        )}

        {medications.map((med, index) => (
          <div key={index} className="p-4 border rounded-lg space-y-2 hover:bg-muted/50 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-lg">{med.name}</h4>
                <p className="text-sm text-muted-foreground">{med.dosage}</p>
              </div>
              <Badge variant="secondary" className="text-xs">
                {med.frequency}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm bg-blue-50 p-2 rounded">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Horarios: {med.time}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Editar
              </Button>
              <Button variant="outline" size="sm" className="text-rose-600 hover:text-rose-700 bg-transparent">
                Eliminar
              </Button>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Vitals section
  if (vitals) {
    return (
      <div className="space-y-3">
        <div className="flex justify-end">
          <Button onClick={() => setShowAddVital(!showAddVital)}>
            {showAddVital ? "Cancelar" : "Registrar Signos Vitales"}
          </Button>
        </div>

        {showAddVital && (
          <div className="p-4 border-2 border-dashed rounded-lg space-y-4 bg-muted/50">
            <h4 className="font-semibold">Registrar Signos Vitales</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Presión Arterial (mmHg)</label>
                <input type="text" placeholder="Ej: 120/80" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Frecuencia Cardíaca (bpm)</label>
                <input type="number" placeholder="Ej: 72" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Temperatura (°C)</label>
                <input type="number" step="0.1" placeholder="Ej: 36.5" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Glucosa (mg/dL)</label>
                <input type="number" placeholder="Ej: 110" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Saturación de Oxígeno (%)</label>
                <input type="number" placeholder="Ej: 98" className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha y Hora</label>
                <input type="datetime-local" className="w-full px-3 py-2 border rounded-lg" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Observaciones (opcional)</label>
              <textarea
                placeholder="Notas adicionales sobre el estado del residente"
                className="w-full px-3 py-2 border rounded-lg min-h-[80px]"
              />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Guardar Registro</Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowAddVital(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {vitals.map((vital, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-2 hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">{new Date(vital.date).toLocaleDateString("es-ES")}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Presión Arterial</p>
                  <p className="font-semibold">{vital.bloodPressure} mmHg</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Frecuencia Cardíaca</p>
                  <p className="font-semibold">{vital.heartRate} bpm</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Temperatura</p>
                  <p className="font-semibold">{vital.temperature}°C</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Glucosa</p>
                  <p className="font-semibold">{vital.glucose} mg/dL</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return null
}
