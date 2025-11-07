"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, AlertCircle, Info, Pill, Package, Calendar } from "lucide-react"

// Mock data
const notifications = [
  {
    id: 1,
    type: "alert",
    title: "Presión Arterial Alta Detectada",
    message: "Carlos Ruiz presenta presión arterial de 155/98 mmHg. Requiere atención médica.",
    time: "Hace 15 minutos",
    read: false,
    priority: "high",
  },
  {
    id: 2,
    type: "medication",
    title: "Medicamento Pendiente",
    message: "Recordatorio: Administrar Losartán a María González a las 14:00",
    time: "Hace 30 minutos",
    read: false,
    priority: "medium",
  },
  {
    id: 3,
    type: "supply",
    title: "Stock Crítico",
    message: "Toallitas Húmedas: Solo quedan 8 paquetes. Reabastecer urgentemente.",
    time: "Hace 1 hora",
    read: false,
    priority: "high",
  },
  {
    id: 4,
    type: "info",
    title: "Nuevo Anuncio Publicado",
    message: "Se ha publicado un nuevo anuncio: Reunión Familiar - Febrero 2024",
    time: "Hace 2 horas",
    read: true,
    priority: "low",
  },
  {
    id: 5,
    type: "schedule",
    title: "Actividad Próxima",
    message: "Terapia Física programada para Ana Martínez a las 16:00",
    time: "Hace 3 horas",
    read: true,
    priority: "medium",
  },
]

export default function NotificationsPage() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertCircle className="w-5 h-5 text-rose-600" />
      case "medication":
        return <Pill className="w-5 h-5 text-green-600" />
      case "supply":
        return <Package className="w-5 h-5 text-amber-600" />
      case "info":
        return <Info className="w-5 h-5 text-blue-600" />
      case "schedule":
        return <Calendar className="w-5 h-5 text-teal-600" />
      default:
        return <Bell className="w-5 h-5 text-gray-600" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "alert":
        return "bg-rose-100"
      case "medication":
        return "bg-green-100"
      case "supply":
        return "bg-amber-100"
      case "info":
        return "bg-blue-100"
      case "schedule":
        return "bg-teal-100"
      default:
        return "bg-gray-100"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-rose-100 text-rose-700 border-rose-200">Alta</Badge>
      case "medium":
        return <Badge className="bg-amber-100 text-amber-700 border-amber-200">Media</Badge>
      case "low":
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">Baja</Badge>
      default:
        return null
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notificaciones</h1>
          <p className="text-muted-foreground mt-1">Centro de alertas y avisos del sistema</p>
        </div>
        <Button variant="outline" className="bg-transparent">
          <CheckCircle className="w-4 h-4 mr-2" />
          Marcar Todas como Leídas
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{notifications.length}</div>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
              <Bell className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-amber-600">{unreadCount}</div>
                <p className="text-sm text-muted-foreground">No Leídas</p>
              </div>
              <AlertCircle className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-rose-600">
                  {notifications.filter((n) => n.priority === "high").length}
                </div>
                <p className="text-sm text-muted-foreground">Alta Prioridad</p>
              </div>
              <AlertCircle className="w-8 h-8 text-rose-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">{notifications.filter((n) => n.read).length}</div>
                <p className="text-sm text-muted-foreground">Leídas</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Todas las Notificaciones</CardTitle>
          <CardDescription>Alertas y avisos recientes del sistema</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.map((notification) => (
            <Card key={notification.id} className={!notification.read ? "border-blue-500 border-l-4" : ""}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div
                    className={`w-12 h-12 ${getTypeColor(notification.type)} rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    {getTypeIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{notification.title}</h3>
                          {!notification.read && (
                            <Badge className="bg-blue-100 text-blue-700 border-blue-200">Nueva</Badge>
                          )}
                          {getPriorityBadge(notification.priority)}
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <Button size="sm" variant="outline" className="bg-transparent">
                            Marcar como Leída
                          </Button>
                        )}
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Ver Detalles
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
