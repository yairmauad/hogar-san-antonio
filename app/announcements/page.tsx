"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Megaphone, Pin, Calendar, User, AlertCircle, Info, CheckCircle } from "lucide-react"

// Mock data
const announcements = [
  {
    id: 1,
    title: "Reunión Familiar - Febrero 2024",
    content:
      "Se invita a todos los familiares a la reunión mensual el próximo sábado 3 de febrero a las 10:00 AM en el salón principal. Agenda: Actividades del mes, mejoras en las instalaciones, y sesión de preguntas.",
    author: "Administración",
    authorRole: "admin",
    date: "2024-01-28",
    time: "09:00",
    priority: "high",
    category: "Evento",
    pinned: true,
    views: 45,
  },
  {
    id: 2,
    title: "Cambio de Horario de Visitas",
    content:
      "A partir del 1 de febrero, el horario de visitas será de 9:00 AM a 7:00 PM de lunes a domingo. Agradecemos su comprensión.",
    author: "Dr. Ramírez",
    authorRole: "medical",
    date: "2024-01-27",
    time: "14:30",
    priority: "medium",
    category: "Información",
    pinned: true,
    views: 38,
  },
  {
    id: 3,
    title: "Actividad Recreativa - Bingo",
    content:
      "Este viernes 2 de febrero tendremos una tarde de bingo a las 3:00 PM. Todos los residentes están invitados. Habrá premios y refrigerios.",
    author: "Coordinación",
    authorRole: "home-staff",
    date: "2024-01-27",
    time: "11:00",
    priority: "low",
    category: "Actividad",
    pinned: false,
    views: 28,
  },
  {
    id: 4,
    title: "Mantenimiento de Instalaciones",
    content:
      "El martes 30 de enero se realizará mantenimiento en el sistema eléctrico del ala norte entre 8:00 AM y 12:00 PM. Puede haber interrupciones temporales del servicio.",
    author: "Mantenimiento",
    authorRole: "admin",
    date: "2024-01-26",
    time: "16:00",
    priority: "medium",
    category: "Mantenimiento",
    pinned: false,
    views: 32,
  },
  {
    id: 5,
    title: "Nueva Nutricionista",
    content:
      "Damos la bienvenida a la Lic. Patricia Morales, quien se une a nuestro equipo como nutricionista. Estará disponible para consultas los martes y jueves.",
    author: "Recursos Humanos",
    authorRole: "admin",
    date: "2024-01-25",
    time: "10:00",
    priority: "low",
    category: "Personal",
    pinned: false,
    views: 22,
  },
]

export default function AnnouncementsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredAnnouncements = announcements
    .filter((announcement) => {
      const matchesSearch =
        announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = categoryFilter === "all" || announcement.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      return new Date(b.date + " " + b.time).getTime() - new Date(a.date + " " + a.time).getTime()
    })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-rose-100 text-rose-700 border-rose-200"
      case "medium":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "low":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta"
      case "medium":
        return "Media"
      case "low":
        return "Baja"
      default:
        return priority
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="w-4 h-4" />
      case "medium":
        return <Info className="w-4 h-4" />
      case "low":
        return <CheckCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  const categories = ["Evento", "Información", "Actividad", "Mantenimiento", "Personal"]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Anuncios</h1>
          <p className="text-muted-foreground mt-1">Comunicaciones y avisos importantes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Anuncio
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Anuncio</DialogTitle>
              <DialogDescription>Publica un anuncio para todo el personal y familiares</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" placeholder="Título del anuncio" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Contenido</Label>
                <Textarea id="content" placeholder="Escribe el contenido del anuncio..." rows={6} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Select>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Seleccionar categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Prioridad</Label>
                  <Select>
                    <SelectTrigger id="priority">
                      <SelectValue placeholder="Seleccionar prioridad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Baja</SelectItem>
                      <SelectItem value="medium">Media</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="pinned" className="rounded" />
                <Label htmlFor="pinned" className="cursor-pointer">
                  Fijar anuncio al inicio
                </Label>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="bg-transparent">
                Cancelar
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Publicar Anuncio</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{announcements.length}</div>
                <p className="text-sm text-muted-foreground">Total Anuncios</p>
              </div>
              <Megaphone className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{announcements.filter((a) => a.pinned).length}</div>
                <p className="text-sm text-muted-foreground">Fijados</p>
              </div>
              <Pin className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{announcements.filter((a) => a.priority === "high").length}</div>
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
                <div className="text-2xl font-bold">{announcements.reduce((acc, a) => acc + a.views, 0)}</div>
                <p className="text-sm text-muted-foreground">Vistas Totales</p>
              </div>
              <User className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar anuncios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={categoryFilter === "all" ? "default" : "outline"}
                onClick={() => setCategoryFilter("all")}
                className={categoryFilter !== "all" ? "bg-transparent" : ""}
              >
                Todos
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={categoryFilter === cat ? "default" : "outline"}
                  onClick={() => setCategoryFilter(cat)}
                  className={categoryFilter !== cat ? "bg-transparent" : ""}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <Card key={announcement.id} className={announcement.pinned ? "border-blue-500 border-2" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {announcement.pinned && (
                      <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                        <Pin className="w-3 h-3 mr-1" />
                        Fijado
                      </Badge>
                    )}
                    <Badge variant="secondary">{announcement.category}</Badge>
                    <Badge className={getPriorityColor(announcement.priority)}>
                      {getPriorityIcon(announcement.priority)}
                      <span className="ml-1">{getPriorityLabel(announcement.priority)}</span>
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{announcement.title}</CardTitle>
                  <CardDescription className="mt-2">{announcement.content}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-blue-500 text-white text-xs">
                        {announcement.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{announcement.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {announcement.authorRole === "admin"
                          ? "Administración"
                          : announcement.authorRole === "medical"
                            ? "Personal Médico"
                            : "Personal del Hogar"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(announcement.date).toLocaleDateString("es-ES")} - {announcement.time}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">
                    <User className="w-4 h-4 inline mr-1" />
                    {announcement.views} vistas
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Ver Detalles
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAnnouncements.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No se encontraron anuncios</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
