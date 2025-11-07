"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Pill, Activity, Package, AlertCircle, Clock, TrendingUp, User, Bell } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// Mock data - will be replaced with real data from Supabase
const stats = [
  {
    title: "Total Residentes",
    value: "24",
    change: "+2 este mes",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Medicamentos Hoy",
    value: "18",
    change: "6 pendientes",
    icon: Pill,
    color: "bg-green-500",
  },
  {
    title: "Signos Vitales",
    value: "12",
    change: "Registrados hoy",
    icon: Activity,
    color: "bg-teal-500",
  },
  {
    title: "Alertas Activas",
    value: "3",
    change: "Requieren atención",
    icon: AlertCircle,
    color: "bg-rose-500",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "medication",
    message: "Medicamento administrado a María González",
    time: "Hace 15 minutos",
    user: "Dr. Ramírez",
  },
  {
    id: 2,
    type: "vital",
    message: "Signos vitales registrados para Juan Pérez",
    time: "Hace 30 minutos",
    user: "Enf. López",
  },
  {
    id: 3,
    type: "supply",
    message: "Cambio de pañal registrado - Ana Martínez",
    time: "Hace 1 hora",
    user: "Cuidador Silva",
  },
  {
    id: 4,
    type: "alert",
    message: "Alerta: Presión arterial alta - Carlos Ruiz",
    time: "Hace 2 horas",
    user: "Sistema",
  },
]

const upcomingTasks = [
  {
    id: 1,
    task: "Administrar medicamento - María González",
    time: "14:00",
    priority: "high",
  },
  {
    id: 2,
    task: "Tomar signos vitales - Juan Pérez",
    time: "15:00",
    priority: "medium",
  },
  {
    id: 3,
    task: "Cambio de pañal - Ana Martínez",
    time: "15:30",
    priority: "medium",
  },
  {
    id: 4,
    task: "Revisión médica - Carlos Ruiz",
    time: "16:00",
    priority: "high",
  },
]

const alerts = [
  {
    id: 1,
    message: "Stock bajo de Paracetamol (5 unidades restantes)",
    severity: "warning",
  },
  {
    id: 2,
    message: "Presión arterial alta detectada en Carlos Ruiz",
    severity: "high",
  },
  {
    id: 3,
    message: "Recordatorio: Reunión familiar mañana a las 10:00",
    severity: "info",
  },
]

const mockResident = {
  id: "1",
  name: "María González",
  age: 78,
  room: "101",
  status: "stable",
}

export default function DashboardPage() {
  const { user } = useAuth()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Buenos días"
    if (hour < 18) return "Buenas tardes"
    return "Buenas noches"
  }

  if (user?.role === "family") {
    return (
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-4xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            {getGreeting()}, {user?.name}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Información de su familiar</p>
        </div>

        {/* Resident Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <User className="w-5 h-5" />
              Resumen de su Familiar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Avatar className="w-16 h-16 sm:w-20 sm:h-20">
                <AvatarFallback className="bg-blue-500 text-white text-xl sm:text-2xl">
                  {mockResident.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold">{mockResident.name}</h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  {mockResident.age} años • Habitación {mockResident.room}
                </p>
                <Badge className="bg-green-100 text-green-700 border-green-200 mt-2">Estable</Badge>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-3">
                Su familiar se encuentra en buen estado de salud. El personal médico está monitoreando constantemente su
                bienestar.
              </p>
              <Button className="w-full" asChild>
                <Link href={`/residents/${mockResident.id}`}>Ver Información Completa</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <Bell className="w-5 h-5" />
              Notificaciones
            </CardTitle>
            <CardDescription>Actualizaciones configuradas para usted</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-900">
                  Recordatorio: Visita familiar programada para mañana a las 15:00
                </p>
                <p className="text-xs text-blue-700 mt-1">Hace 2 horas</p>
              </div>
              <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-900">
                  Actualización: {mockResident.name} participó en actividad recreativa hoy
                </p>
                <p className="text-xs text-green-700 mt-1">Hace 5 horas</p>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/notifications">Ver Todas las Notificaciones</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
          {getGreeting()}, {user?.name}
        </h1>
        <p className="text-muted-foreground mt-1 text-sm sm:text-base">Resumen general del hogar</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <AlertCircle className="w-5 h-5" />
              Alertas Importantes
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">Notificaciones que requieren atención</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border-l-4 ${
                  alert.severity === "high"
                    ? "bg-rose-50 border-rose-500"
                    : alert.severity === "warning"
                      ? "bg-amber-50 border-amber-500"
                      : "bg-blue-50 border-blue-500"
                }`}
              >
                <p className="text-xs sm:text-sm font-medium">{alert.message}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2 bg-transparent" asChild>
              <Link href="/notifications">Ver todas las notificaciones</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <Clock className="w-5 h-5" />
              Tareas Próximas
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">Actividades programadas para hoy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-muted rounded-lg gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium truncate">{task.task}</p>
                  <p className="text-xs text-muted-foreground mt-1">{task.time}</p>
                </div>
                <Badge variant={task.priority === "high" ? "destructive" : "secondary"} className="text-xs shrink-0">
                  {task.priority === "high" ? "Alta" : "Media"}
                </Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2 bg-transparent" asChild>
              <Link href="/schedule">Ver agenda completa</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <TrendingUp className="w-5 h-5" />
            Actividad Reciente
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">Últimas acciones registradas en el sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 sm:gap-4 pb-4 border-b last:border-0 last:pb-0">
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === "medication"
                      ? "bg-green-100"
                      : activity.type === "vital"
                        ? "bg-teal-100"
                        : activity.type === "supply"
                          ? "bg-blue-100"
                          : "bg-rose-100"
                  }`}
                >
                  {activity.type === "medication" ? (
                    <Pill className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  ) : activity.type === "vital" ? (
                    <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
                  ) : activity.type === "supply" ? (
                    <Package className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium">{activity.message}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                    <span className="text-xs text-muted-foreground">•</span>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Acciones Rápidas</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Accesos directos a funciones comunes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-3 sm:py-4 flex-col gap-2 bg-transparent" asChild>
              <Link href="/residents">
                <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-sm">Ver Residentes</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-3 sm:py-4 flex-col gap-2 bg-transparent" asChild>
              <Link href="/medications">
                <Pill className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-sm">Medicamentos</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-3 sm:py-4 flex-col gap-2 bg-transparent" asChild>
              <Link href="/vitals">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-sm">Signos Vitales</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-3 sm:py-4 flex-col gap-2 bg-transparent" asChild>
              <Link href="/supplies">
                <Package className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-sm">Insumos</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
