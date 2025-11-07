"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Plus, Users, Pill, Activity } from "lucide-react"

// Mock data
const scheduleItems = [
  {
    id: 1,
    time: "08:00",
    title: "Administración de Medicamentos Matutinos",
    type: "medication",
    residents: ["María González", "Juan Pérez", "Carlos Ruiz"],
    assignedTo: "Enf. López",
    status: "completed",
  },
  {
    id: 2,
    time: "09:00",
    title: "Toma de Signos Vitales",
    type: "vitals",
    residents: ["Todos los residentes"],
    assignedTo: "Enf. Martínez",
    status: "in-progress",
  },
  {
    id: 3,
    time: "10:00",
    title: "Actividad Recreativa - Ejercicios",
    type: "activity",
    residents: ["Grupo A"],
    assignedTo: "Terapeuta Gómez",
    status: "scheduled",
  },
  {
    id: 4,
    time: "12:00",
    title: "Cambios de Pañal Programados",
    type: "care",
    residents: ["Ana Martínez", "Carlos Ruiz"],
    assignedTo: "Cuidador Silva",
    status: "scheduled",
  },
  {
    id: 5,
    time: "14:00",
    title: "Administración de Medicamentos Vespertinos",
    type: "medication",
    residents: ["María González", "Rosa Fernández"],
    assignedTo: "Enf. López",
    status: "scheduled",
  },
  {
    id: 6,
    time: "15:00",
    title: "Visita Médica - Dr. Ramírez",
    type: "medical",
    residents: ["Carlos Ruiz", "Juan Pérez"],
    assignedTo: "Dr. Ramírez",
    status: "scheduled",
  },
  {
    id: 7,
    time: "16:00",
    title: "Terapia Física",
    type: "therapy",
    residents: ["Ana Martínez", "José López"],
    assignedTo: "Fisioterapeuta Ruiz",
    status: "scheduled",
  },
  {
    id: 8,
    time: "20:00",
    title: "Administración de Medicamentos Nocturnos",
    type: "medication",
    residents: ["María González", "José López"],
    assignedTo: "Enf. Nocturna",
    status: "scheduled",
  },
]

export default function SchedulePage() {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "medication":
        return "bg-green-100 text-green-700 border-green-200"
      case "vitals":
        return "bg-teal-100 text-teal-700 border-teal-200"
      case "activity":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "care":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "medical":
        return "bg-rose-100 text-rose-700 border-rose-200"
      case "therapy":
        return "bg-amber-100 text-amber-700 border-amber-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      medication: "Medicamento",
      vitals: "Signos Vitales",
      activity: "Actividad",
      care: "Cuidado",
      medical: "Médico",
      therapy: "Terapia",
    }
    return labels[type] || type
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "medication":
        return <Pill className="w-4 h-4" />
      case "vitals":
        return <Activity className="w-4 h-4" />
      case "activity":
      case "care":
      case "medical":
      case "therapy":
        return <Users className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "scheduled":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Completado"
      case "in-progress":
        return "En Progreso"
      case "scheduled":
        return "Programado"
      default:
        return status
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agenda del Día</h1>
          <p className="text-muted-foreground mt-1">Actividades y tareas programadas</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Actividad
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{scheduleItems.length}</div>
                <p className="text-sm text-muted-foreground">Total Actividades</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {scheduleItems.filter((s) => s.status === "completed").length}
                </div>
                <p className="text-sm text-muted-foreground">Completadas</p>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {scheduleItems.filter((s) => s.status === "in-progress").length}
                </div>
                <p className="text-sm text-muted-foreground">En Progreso</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-600">
                  {scheduleItems.filter((s) => s.status === "scheduled").length}
                </div>
                <p className="text-sm text-muted-foreground">Programadas</p>
              </div>
              <Calendar className="w-8 h-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Schedule Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Horario de Hoy</CardTitle>
          <CardDescription>
            {new Date().toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {scheduleItems.map((item) => (
            <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-blue-700">{item.time}</span>
                </div>
                {item.id !== scheduleItems.length && <div className="w-0.5 h-full bg-border mt-2" />}
              </div>
              <Card className="flex-1">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getTypeColor(item.type)}>
                          {getTypeIcon(item.type)}
                          <span className="ml-1">{getTypeLabel(item.type)}</span>
                        </Badge>
                        <Badge className={getStatusColor(item.status)}>{getStatusLabel(item.status)}</Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>
                          <span className="font-medium">Residentes:</span> {item.residents.join(", ")}
                        </p>
                        <p>
                          <span className="font-medium">Asignado a:</span> {item.assignedTo}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {item.status === "scheduled" && <Button size="sm">Iniciar</Button>}
                      {item.status === "in-progress" && (
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Completar
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Detalles
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
