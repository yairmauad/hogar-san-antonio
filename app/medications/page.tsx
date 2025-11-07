"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Plus, Pill, Clock, CheckCircle2, AlertCircle, Package } from "lucide-react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"

// Mock data
const medicationSchedule = [
  {
    id: 1,
    time: "08:00",
    medications: [
      {
        id: 1,
        residentName: "María González",
        residentRoom: "101",
        medication: "Metformina",
        dosage: "500mg",
        status: "completed",
        administeredBy: "Enf. López",
        administeredAt: "08:05",
      },
      {
        id: 2,
        residentName: "Juan Pérez",
        residentRoom: "102",
        medication: "Donepezilo",
        dosage: "10mg",
        status: "completed",
        administeredBy: "Enf. López",
        administeredAt: "08:10",
      },
      {
        id: 3,
        residentName: "Carlos Ruiz",
        residentRoom: "104",
        medication: "Enalapril",
        dosage: "20mg",
        status: "pending",
      },
    ],
  },
  {
    id: 2,
    time: "12:00",
    medications: [
      {
        id: 4,
        residentName: "Ana Martínez",
        residentRoom: "103",
        medication: "Calcio + Vitamina D",
        dosage: "600mg",
        status: "pending",
      },
      {
        id: 5,
        residentName: "Rosa Fernández",
        residentRoom: "105",
        medication: "Insulina",
        dosage: "10 UI",
        status: "pending",
      },
    ],
  },
  {
    id: 3,
    time: "14:00",
    medications: [
      {
        id: 6,
        residentName: "María González",
        residentRoom: "101",
        medication: "Losartán",
        dosage: "50mg",
        status: "pending",
      },
    ],
  },
  {
    id: 4,
    time: "20:00",
    medications: [
      {
        id: 7,
        residentName: "María González",
        residentRoom: "101",
        medication: "Metformina",
        dosage: "500mg",
        status: "scheduled",
      },
      {
        id: 8,
        residentName: "José López",
        residentRoom: "106",
        medication: "Atorvastatina",
        dosage: "40mg",
        status: "scheduled",
      },
    ],
  },
]

const medicationInventory = [
  { id: 1, name: "Metformina", stock: 120, unit: "tabletas", minStock: 50, status: "good" },
  { id: 2, name: "Losartán", stock: 45, unit: "tabletas", minStock: 50, status: "low" },
  { id: 3, name: "Paracetamol", stock: 5, unit: "cajas", minStock: 10, status: "critical" },
  { id: 4, name: "Insulina", stock: 80, unit: "viales", minStock: 30, status: "good" },
  { id: 5, name: "Atorvastatina", stock: 90, unit: "tabletas", minStock: 50, status: "good" },
  { id: 6, name: "Enalapril", stock: 35, unit: "tabletas", minStock: 40, status: "low" },
]

export default function MedicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "pending":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "scheduled":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "missed":
        return "bg-rose-100 text-rose-700 border-rose-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Completado"
      case "pending":
        return "Pendiente"
      case "scheduled":
        return "Programado"
      case "missed":
        return "Omitido"
      default:
        return status
    }
  }

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-700 border-green-200"
      case "low":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "critical":
        return "bg-rose-100 text-rose-700 border-rose-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStockStatusLabel = (status: string) => {
    switch (status) {
      case "good":
        return "Stock Bueno"
      case "low":
        return "Stock Bajo"
      case "critical":
        return "Stock Crítico"
      default:
        return status
    }
  }

  const totalScheduled = medicationSchedule.reduce((acc, slot) => acc + slot.medications.length, 0)
  const totalCompleted = medicationSchedule.reduce(
    (acc, slot) => acc + slot.medications.filter((m) => m.status === "completed").length,
    0,
  )
  const totalPending = medicationSchedule.reduce(
    (acc, slot) => acc + slot.medications.filter((m) => m.status === "pending").length,
    0,
  )

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Medicamentos"
        description="Gestión de medicamentos y administración"
        action={
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Medicamento
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{totalScheduled}</div>
                <p className="text-sm text-muted-foreground">Total Hoy</p>
              </div>
              <Pill className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">{totalCompleted}</div>
                <p className="text-sm text-muted-foreground">Completados</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-amber-600">{totalPending}</div>
                <p className="text-sm text-muted-foreground">Pendientes</p>
              </div>
              <Clock className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-rose-600">
                  {medicationInventory.filter((m) => m.status === "critical" || m.status === "low").length}
                </div>
                <p className="text-sm text-muted-foreground">Stock Bajo</p>
              </div>
              <AlertCircle className="w-8 h-8 text-rose-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="schedule">Horario de Administración</TabsTrigger>
          <TabsTrigger value="inventory">Inventario</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Horario del Día</CardTitle>
                  <CardDescription>Medicamentos programados para hoy</CardDescription>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar residente..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {medicationSchedule.map((timeSlot) => (
                <div key={timeSlot.id} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">{timeSlot.time}</h3>
                    <Badge variant="secondary">{timeSlot.medications.length} medicamentos</Badge>
                  </div>
                  <div className="space-y-2 pl-7">
                    {timeSlot.medications
                      .filter(
                        (med) =>
                          med.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.medication.toLowerCase().includes(searchQuery.toLowerCase()),
                      )
                      .map((med) => (
                        <Card key={med.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 flex-1">
                                <Avatar className="w-10 h-10">
                                  <AvatarFallback className="bg-blue-500 text-white text-sm">
                                    {med.residentName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium">{med.residentName}</p>
                                    <span className="text-sm text-muted-foreground">• Hab. {med.residentRoom}</span>
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {med.medication} - {med.dosage}
                                  </p>
                                  {med.status === "completed" && (
                                    <p className="text-xs text-green-600 mt-1">
                                      Administrado por {med.administeredBy} a las {med.administeredAt}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge className={getStatusColor(med.status)}>{getStatusLabel(med.status)}</Badge>
                                {med.status === "pending" && (
                                  <Button size="sm" className="ml-2">
                                    Administrar
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Inventario de Medicamentos
                  </CardTitle>
                  <CardDescription>Control de stock y alertas de reabastecimiento</CardDescription>
                </div>
                <Button asChild>
                  <Link href="/medications/inventory/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar Stock
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {medicationInventory.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Pill className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{item.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                Stock: {item.stock} {item.unit}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Stock Mínimo</p>
                            <p className="font-medium">
                              {item.minStock} {item.unit}
                            </p>
                          </div>
                          <Badge className={getStockStatusColor(item.status)}>{getStockStatusLabel(item.status)}</Badge>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            Reabastecer
                          </Button>
                        </div>
                      </div>
                      {item.status !== "good" && (
                        <div className="mt-3 pt-3 border-t">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                item.status === "critical" ? "bg-rose-500" : "bg-amber-500"
                              }`}
                              style={{ width: `${(item.stock / item.minStock) * 100}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.status === "critical"
                              ? "¡Urgente! Reabastecer inmediatamente"
                              : "Considerar reabastecimiento pronto"}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
