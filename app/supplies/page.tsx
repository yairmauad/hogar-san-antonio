"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Package, Clock, CheckCircle2, AlertCircle, TrendingUp, Baby } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

// Mock data
const diaperChanges = [
  {
    id: 1,
    residentName: "María González",
    residentRoom: "101",
    time: "08:00",
    type: "Cambio de rutina",
    condition: "Limpio",
    notes: "Sin irritación",
    staff: "Cuidador Silva",
    status: "completed",
  },
  {
    id: 2,
    residentName: "Juan Pérez",
    residentRoom: "102",
    time: "08:30",
    type: "Cambio de rutina",
    condition: "Mojado",
    notes: "Aplicada crema protectora",
    staff: "Cuidador Silva",
    status: "completed",
  },
  {
    id: 3,
    residentName: "Ana Martínez",
    residentRoom: "103",
    time: "12:00",
    type: "Cambio programado",
    condition: "Pendiente",
    notes: "",
    staff: "",
    status: "pending",
  },
  {
    id: 4,
    residentName: "Carlos Ruiz",
    residentRoom: "104",
    time: "12:00",
    type: "Cambio programado",
    condition: "Pendiente",
    notes: "",
    staff: "",
    status: "pending",
  },
]

const supplyInventory = [
  {
    id: 1,
    name: "Pañales Talla M",
    category: "Higiene",
    stock: 45,
    unit: "unidades",
    minStock: 50,
    status: "low",
    lastRestocked: "2024-01-20",
    monthlyUsage: 180,
  },
  {
    id: 2,
    name: "Pañales Talla L",
    category: "Higiene",
    stock: 120,
    unit: "unidades",
    minStock: 80,
    status: "good",
    lastRestocked: "2024-01-25",
    monthlyUsage: 200,
  },
  {
    id: 3,
    name: "Toallitas Húmedas",
    category: "Higiene",
    stock: 8,
    unit: "paquetes",
    minStock: 15,
    status: "critical",
    lastRestocked: "2024-01-15",
    monthlyUsage: 30,
  },
  {
    id: 4,
    name: "Crema Protectora",
    category: "Cuidado de Piel",
    stock: 12,
    unit: "tubos",
    minStock: 10,
    status: "good",
    lastRestocked: "2024-01-22",
    monthlyUsage: 15,
  },
  {
    id: 5,
    name: "Guantes Desechables",
    category: "Protección",
    stock: 250,
    unit: "unidades",
    minStock: 200,
    status: "good",
    lastRestocked: "2024-01-26",
    monthlyUsage: 500,
  },
  {
    id: 6,
    name: "Sábanas Desechables",
    category: "Higiene",
    stock: 30,
    unit: "unidades",
    minStock: 40,
    status: "low",
    lastRestocked: "2024-01-18",
    monthlyUsage: 80,
  },
]

const usageData = [
  { day: "Lun", diapers: 28, wipes: 12, cream: 8 },
  { day: "Mar", diapers: 32, wipes: 14, cream: 10 },
  { day: "Mié", diapers: 30, wipes: 13, cream: 9 },
  { day: "Jue", diapers: 29, wipes: 11, cream: 7 },
  { day: "Vie", diapers: 31, wipes: 15, cream: 11 },
  { day: "Sáb", diapers: 27, wipes: 10, cream: 6 },
  { day: "Dom", diapers: 28, wipes: 12, cream: 8 },
]

export default function SuppliesPage() {
  const [searchQuery, setSearchQuery] = useState("")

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

  const completedChanges = diaperChanges.filter((c) => c.status === "completed").length
  const pendingChanges = diaperChanges.filter((c) => c.status === "pending").length
  const criticalSupplies = supplyInventory.filter((s) => s.status === "critical").length
  const lowSupplies = supplyInventory.filter((s) => s.status === "low").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pañales e Insumos</h1>
          <p className="text-muted-foreground mt-1">Gestión de cambios y control de inventario</p>
        </div>
        <Button asChild>
          <Plus className="w-4 h-4 mr-2" />
          Registrar Cambio
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{diaperChanges.length}</div>
                <p className="text-sm text-muted-foreground">Cambios Hoy</p>
              </div>
              <Baby className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">{completedChanges}</div>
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
                <div className="text-2xl font-bold text-amber-600">{pendingChanges}</div>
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
                <div className="text-2xl font-bold text-rose-600">{criticalSupplies + lowSupplies}</div>
                <p className="text-sm text-muted-foreground">Insumos Bajos</p>
              </div>
              <AlertCircle className="w-8 h-8 text-rose-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="changes" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="changes">Cambios de Pañal</TabsTrigger>
          <TabsTrigger value="inventory">Inventario</TabsTrigger>
          <TabsTrigger value="usage">Uso y Estadísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="changes" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Registro de Cambios</CardTitle>
                  <CardDescription>Cambios de pañal programados y completados</CardDescription>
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
            <CardContent className="space-y-3">
              {diaperChanges
                .filter(
                  (change) =>
                    change.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    change.residentRoom.includes(searchQuery),
                )
                .map((change) => (
                  <Card key={change.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-blue-500 text-white text-sm">
                              {change.residentName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{change.residentName}</p>
                              <span className="text-sm text-muted-foreground">• Hab. {change.residentRoom}</span>
                              <Badge variant="secondary" className="text-xs">
                                {change.time}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{change.type}</p>
                            {change.status === "completed" && (
                              <div className="mt-1 space-y-1">
                                <p className="text-xs">
                                  <span className="font-medium">Condición:</span> {change.condition}
                                </p>
                                {change.notes && (
                                  <p className="text-xs">
                                    <span className="font-medium">Notas:</span> {change.notes}
                                  </p>
                                )}
                                <p className="text-xs text-green-600">Realizado por {change.staff}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {change.status === "completed" ? (
                            <Badge className="bg-green-100 text-green-700 border-green-200">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completado
                            </Badge>
                          ) : (
                            <>
                              <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                                <Clock className="w-3 h-3 mr-1" />
                                Pendiente
                              </Badge>
                              <Button size="sm" className="ml-2">
                                Registrar
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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
                    Inventario de Insumos
                  </CardTitle>
                  <CardDescription>Control de stock y alertas de reabastecimiento</CardDescription>
                </div>
                <Button asChild>
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Stock
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {supplyInventory.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{item.name}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {item.category}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 mt-1">
                              <p className="text-sm text-muted-foreground">
                                Stock: <span className="font-medium">{item.stock}</span> {item.unit}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Uso mensual: <span className="font-medium">{item.monthlyUsage}</span> {item.unit}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Último reabastecimiento: {new Date(item.lastRestocked).toLocaleDateString("es-ES")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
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
                            : `Considerar reabastecimiento pronto (mínimo: ${item.minStock} ${item.unit})`}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Estadísticas de Uso
              </CardTitle>
              <CardDescription>Consumo de insumos durante la última semana</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="diapers" fill="#3b82f6" name="Pañales" />
                  <Bar dataKey="wipes" fill="#14b8a6" name="Toallitas (paquetes)" />
                  <Bar dataKey="cream" fill="#f59e0b" name="Crema (tubos)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Promedio Diario</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pañales</span>
                    <span className="font-semibold">29 unidades</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Toallitas</span>
                    <span className="font-semibold">12 paquetes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Crema</span>
                    <span className="font-semibold">8 tubos</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Proyección Mensual</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pañales</span>
                    <span className="font-semibold">870 unidades</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Toallitas</span>
                    <span className="font-semibold">360 paquetes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Crema</span>
                    <span className="font-semibold">240 tubos</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Días Restantes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pañales M</span>
                    <span className="font-semibold text-amber-600">1.5 días</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pañales L</span>
                    <span className="font-semibold text-green-600">4 días</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Toallitas</span>
                    <span className="font-semibold text-rose-600">0.7 días</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
