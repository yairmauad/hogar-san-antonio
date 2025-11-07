import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Phone, Mail, MapPin, Calendar, Heart, Pill, Activity, FileText, Edit } from "lucide-react"
import Link from "next/link"
import { ResidentDetailClient } from "@/components/resident-detail-client"

// Mock data
const residentData = {
  id: 1,
  name: "María González",
  age: 78,
  room: "101",
  status: "stable",
  admissionDate: "2023-01-15",
  birthDate: "1946-05-20",
  phone: "+1 234-567-8901",
  email: "maria.gonzalez@email.com",
  address: "Calle Principal 123, Ciudad",
  emergencyContact: "Ana González (Hija)",
  emergencyPhone: "+1 234-567-8902",
  emergencyEmail: "ana.gonzalez@email.com",
  medicalConditions: ["Diabetes Tipo 2", "Hipertensión Arterial"],
  allergies: ["Penicilina"],
  bloodType: "O+",
  avatar: null,
  medications: [
    { name: "Metformina", dosage: "500mg", frequency: "2 veces al día", time: "08:00, 20:00" },
    { name: "Losartán", dosage: "50mg", frequency: "1 vez al día", time: "08:00" },
  ],
  recentVitals: [
    { date: "2024-01-28", bloodPressure: "130/85", heartRate: "72", temperature: "36.5", glucose: "110" },
    { date: "2024-01-27", bloodPressure: "125/80", heartRate: "70", temperature: "36.6", glucose: "105" },
    { date: "2024-01-26", bloodPressure: "128/82", heartRate: "74", temperature: "36.4", glucose: "115" },
  ],
  notes: [
    {
      date: "2024-01-28",
      author: "Dr. Ramírez",
      content: "Paciente estable. Continuar con tratamiento actual.",
    },
    {
      date: "2024-01-25",
      author: "Enf. López",
      content: "Se observa mejoría en niveles de glucosa. Mantener dieta.",
    },
  ],
}

export default async function ResidentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resident = residentData // In real app, fetch by id

  const getStatusColor = (status: string) => {
    switch (status) {
      case "stable":
        return "bg-green-100 text-green-700 border-green-200"
      case "attention":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "critical":
        return "bg-rose-100 text-rose-700 border-rose-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "stable":
        return "Estable"
      case "attention":
        return "Atención"
      case "critical":
        return "Crítico"
      default:
        return status
    }
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <ResidentDetailClient id={id}>
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold">Perfil del Residente</h1>
          <p className="text-muted-foreground mt-1 text-sm">Información detallada y historial médico</p>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link href={`/residents/${id}/edit`}>
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Link>
        </Button>
      </ResidentDetailClient>

      {/* Profile Card */}
      <Card>
        <CardContent className="pt-4 sm:pt-6">
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
            <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
              <AvatarImage src={resident.avatar || undefined} />
              <AvatarFallback className="bg-blue-500 text-white text-xl sm:text-2xl">
                {resident.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold">{resident.name}</h2>
                  <p className="text-muted-foreground text-sm sm:text-base">{resident.age} años</p>
                </div>
                <Badge className={getStatusColor(resident.status)}>{getStatusLabel(resident.status)}</Badge>
              </div>
              <div className="grid gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">Habitación {resident.room}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">
                    Nacimiento: {new Date(resident.birthDate).toLocaleDateString("es-ES")}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Heart className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">Tipo de Sangre: {resident.bloodType}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{resident.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{resident.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="truncate">
                    Ingreso: {new Date(resident.admissionDate).toLocaleDateString("es-ES")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="medical" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="medical" className="text-xs sm:text-sm">
            Información Médica
          </TabsTrigger>
          <TabsTrigger value="medications" className="text-xs sm:text-sm">
            Medicamentos
          </TabsTrigger>
          <TabsTrigger value="vitals" className="text-xs sm:text-sm">
            Signos Vitales
          </TabsTrigger>
          <TabsTrigger value="notes" className="text-xs sm:text-sm">
            Notas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="medical" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Condiciones Médicas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {resident.medicalConditions.map((condition) => (
                  <div key={condition} className="p-3 bg-muted rounded-lg">
                    <p className="font-medium">{condition}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alergias</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {resident.allergies.map((allergy) => (
                  <div key={allergy} className="p-3 bg-rose-50 border border-rose-200 rounded-lg">
                    <p className="font-medium text-rose-700">{allergy}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Contacto de Emergencia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{resident.emergencyContact}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{resident.emergencyPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{resident.emergencyEmail}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="w-5 h-5" />
                Medicamentos Actuales
              </CardTitle>
              <CardDescription>Lista de medicamentos y horarios de administración</CardDescription>
            </CardHeader>
            <CardContent>
              <ResidentDetailClient id={id} medications={resident.medications} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vitals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Signos Vitales Recientes
              </CardTitle>
              <CardDescription>Últimos registros de signos vitales</CardDescription>
            </CardHeader>
            <CardContent>
              <ResidentDetailClient id={id} vitals={resident.recentVitals} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Notas Médicas
              </CardTitle>
              <CardDescription>Observaciones y notas del personal médico</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {resident.notes.map((note, index) => (
                <div key={index} className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{note.author}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(note.date).toLocaleDateString("es-ES")}
                    </span>
                  </div>
                  <p className="text-sm">{note.content}</p>
                </div>
              ))}
              <Button variant="outline" className="w-full bg-transparent">
                Agregar Nota
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
