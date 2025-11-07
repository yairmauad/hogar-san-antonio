"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Plus,
  Activity,
  Heart,
  Thermometer,
  Droplet,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertCircle,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { PageHeader } from "@/components/page-header"

// Mock data
const residents = [
  {
    id: 1,
    name: "María González",
    room: "101",
    lastCheck: "2024-01-28 08:30",
    vitals: {
      bloodPressure: { systolic: 130, diastolic: 85, status: "normal" },
      heartRate: { value: 72, status: "normal" },
      temperature: { value: 36.5, status: "normal" },
      glucose: { value: 110, status: "normal" },
      oxygen: { value: 98, status: "normal" },
    },
  },
  {
    id: 2,
    name: "Juan Pérez",
    room: "102",
    lastCheck: "2024-01-28 08:45",
    vitals: {
      bloodPressure: { systolic: 145, diastolic: 92, status: "high" },
      heartRate: { value: 88, status: "high" },
      temperature: { value: 36.8, status: "normal" },
      glucose: { value: 95, status: "normal" },
      oxygen: { value: 96, status: "normal" },
    },
  },
  {
    id: 3,
    name: "Ana Martínez",
    room: "103",
    lastCheck: "2024-01-28 09:00",
    vitals: {
      bloodPressure: { systolic: 118, diastolic: 75, status: "normal" },
      heartRate: { value: 68, status: "normal" },
      temperature: { value: 36.4, status: "normal" },
      glucose: { value: 105, status: "normal" },
      oxygen: { value: 99, status: "normal" },
    },
  },
  {
    id: 4,
    name: "Carlos Ruiz",
    room: "104",
    lastCheck: "2024-01-28 09:15",
    vitals: {
      bloodPressure: { systolic: 155, diastolic: 98, status: "critical" },
      heartRate: { value: 95, status: "high" },
      temperature: { value: 37.2, status: "high" },
      glucose: { value: 180, status: "high" },
      oxygen: { value: 94, status: "low" },
    },
  },
]

const historicalData = [
  { date: "Lun", bloodPressure: 128, heartRate: 70, temperature: 36.5, glucose: 105 },
  { date: "Mar", bloodPressure: 130, heartRate: 72, temperature: 36.6, glucose: 110 },
  { date: "Mié", bloodPressure: 125, heartRate: 68, temperature: 36.4, glucose: 108 },
  { date: "Jue", bloodPressure: 132, heartRate: 74, temperature: 36.7, glucose: 112 },
  { date: "Vie", bloodPressure: 128, heartRate: 71, temperature: 36.5, glucose: 107 },
  { date: "Sáb", bloodPressure: 130, heartRate: 73, temperature: 36.6, glucose: 115 },
  { date: "Dom", bloodPressure: 130, heartRate: 72, temperature: 36.5, glucose: 110 },
]

export default function VitalsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedResident, setSelectedResident] = useState<number | null>(null)

  const filteredResidents = residents.filter(
    (resident) =>
      resident.name.toLowerCase().includes(searchQuery.toLowerCase()) || resident.room.includes(searchQuery),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600"
      case "high":
        return "text-amber-600"
      case "low":
        return "text-blue-600"
      case "critical":
        return "text-rose-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-100 text-green-700 border-green-200"
      case "high":
      case "low":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "critical":
        return "bg-rose-100 text-rose-700 border-rose-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "high":
        return <TrendingUp className="w-4 h-4" />
      case "low":
        return <TrendingDown className="w-4 h-4" />
      case "critical":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Minus className="w-4 h-4" />
    }
  }

  const criticalCount = residents.filter((r) =>
    Object.values(r.vitals).some((v: any) => v.status === "critical"),
  ).length
  const attentionCount = residents.filter((r) => Object.values(r.vitals).some((v: any) => v.status === "high")).length

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Signos Vitales"
        description="Monitoreo de salud de los residentes"
        action={
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Registrar Signos
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{residents.length}</div>
                <p className="text-sm text-muted-foreground">Residentes</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {residents.length - criticalCount - attentionCount}
                </div>
                <p className="text-sm text-muted-foreground">Normales</p>
              </div>
              <Heart className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-amber-600">{attentionCount}</div>
                <p className="text-sm text-muted-foreground">Requieren Atención</p>
              </div>
              <AlertCircle className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-rose-600">{criticalCount}</div>
                <p className="text-sm text-muted-foreground">Estado Crítico</p>
              </div>
              <AlertCircle className="w-8 h-8 text-rose-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar residente por nombre o habitación..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Residents Vitals */}
      <div className="grid gap-4 lg:grid-cols-2">
        {filteredResidents.map((resident) => (
          <Card key={resident.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-blue-500 text-white">
                      {resident.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{resident.name}</CardTitle>
                    <CardDescription>Habitación {resident.room}</CardDescription>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedResident(resident.id)}
                  className="bg-transparent"
                >
                  Ver Historial
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Última revisión: {resident.lastCheck}</p>

              {/* Blood Pressure */}
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Presión Arterial</p>
                    <p className={`text-lg font-bold ${getStatusColor(resident.vitals.bloodPressure.status)}`}>
                      {resident.vitals.bloodPressure.systolic}/{resident.vitals.bloodPressure.diastolic} mmHg
                    </p>
                  </div>
                </div>
                <Badge className={getStatusBadgeColor(resident.vitals.bloodPressure.status)}>
                  {getStatusIcon(resident.vitals.bloodPressure.status)}
                </Badge>
              </div>

              {/* Heart Rate */}
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Frecuencia Cardíaca</p>
                    <p className={`text-lg font-bold ${getStatusColor(resident.vitals.heartRate.status)}`}>
                      {resident.vitals.heartRate.value} bpm
                    </p>
                  </div>
                </div>
                <Badge className={getStatusBadgeColor(resident.vitals.heartRate.status)}>
                  {getStatusIcon(resident.vitals.heartRate.status)}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {/* Temperature */}
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Thermometer className="w-4 h-4 text-orange-600" />
                    <p className="text-xs font-medium">Temp.</p>
                  </div>
                  <p className={`text-sm font-bold ${getStatusColor(resident.vitals.temperature.status)}`}>
                    {resident.vitals.temperature.value}°C
                  </p>
                </div>

                {/* Glucose */}
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Droplet className="w-4 h-4 text-blue-600" />
                    <p className="text-xs font-medium">Glucosa</p>
                  </div>
                  <p className={`text-sm font-bold ${getStatusColor(resident.vitals.glucose.status)}`}>
                    {resident.vitals.glucose.value}
                  </p>
                </div>

                {/* Oxygen */}
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-teal-600" />
                    <p className="text-xs font-medium">SpO2</p>
                  </div>
                  <p className={`text-sm font-bold ${getStatusColor(resident.vitals.oxygen.status)}`}>
                    {resident.vitals.oxygen.value}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Historical Chart */}
      {selectedResident && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Historial de Signos Vitales</CardTitle>
                <CardDescription>
                  {residents.find((r) => r.id === selectedResident)?.name} - Última semana
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedResident(null)} className="bg-transparent">
                Cerrar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="bloodPressure" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="bloodPressure">Presión</TabsTrigger>
                <TabsTrigger value="heartRate">Frecuencia</TabsTrigger>
                <TabsTrigger value="temperature">Temperatura</TabsTrigger>
                <TabsTrigger value="glucose">Glucosa</TabsTrigger>
              </TabsList>

              <TabsContent value="bloodPressure">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="bloodPressure"
                      stroke="#ef4444"
                      strokeWidth={2}
                      name="Presión (sistólica)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>

              <TabsContent value="heartRate">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="heartRate"
                      stroke="#f97316"
                      strokeWidth={2}
                      name="Frecuencia Cardíaca (bpm)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>

              <TabsContent value="temperature">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[36, 38]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="#eab308"
                      strokeWidth={2}
                      name="Temperatura (°C)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>

              <TabsContent value="glucose">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="glucose" stroke="#3b82f6" strokeWidth={2} name="Glucosa (mg/dL)" />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
