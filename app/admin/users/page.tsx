"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { UserPlus, Mail, Shield, Edit, Trash2 } from "lucide-react"
import type { UserRole } from "@/lib/auth-context"

interface UserAccount {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
}

const mockUserAccounts: UserAccount[] = [
  { id: "1", name: "Administrador", email: "admin@hogar.com", role: "admin", createdAt: "2024-01-15" },
  { id: "2", name: "Dr. García", email: "medico@hogar.com", role: "medical", createdAt: "2024-01-20" },
  { id: "3", name: "María López", email: "personal@hogar.com", role: "home-staff", createdAt: "2024-02-01" },
  { id: "4", name: "Juan Pérez", email: "familia@hogar.com", role: "family", createdAt: "2024-02-10" },
]

export default function UsersManagementPage() {
  const [users, setUsers] = useState<UserAccount[]>(mockUserAccounts)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "home-staff" as UserRole })

  const getRoleLabel = (role: UserRole) => {
    const labels = {
      admin: "Administrador",
      medical: "Personal Médico",
      "home-staff": "Personal del Hogar",
      family: "Familiar",
    }
    return labels[role]
  }

  const getRoleBadgeColor = (role: UserRole) => {
    const colors = {
      admin: "bg-blue-500",
      medical: "bg-green-500",
      "home-staff": "bg-teal-500",
      family: "bg-rose-500",
    }
    return colors[role]
  }

  const handleAddUser = () => {
    const user: UserAccount = {
      id: String(users.length + 1),
      ...newUser,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setUsers([...users, user])
    setNewUser({ name: "", email: "", role: "home-staff" })
    setIsAddDialogOpen(false)
  }

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Usuarios</h1>
          <p className="text-muted-foreground text-balance">
            Administra las cuentas de usuario y asigna roles de acceso
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="w-4 h-4" />
              Agregar Usuario
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nueva Cuenta</DialogTitle>
              <DialogDescription>Ingresa los datos del nuevo usuario y asigna su rol en el sistema</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input
                  id="name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="Ej: María García"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="correo@ejemplo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Rol de Usuario</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value) => setNewUser({ ...newUser, role: value as UserRole })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="medical">Personal Médico</SelectItem>
                    <SelectItem value="home-staff">Personal del Hogar</SelectItem>
                    <SelectItem value="family">Familiar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddUser} className="w-full">
                Crear Usuario
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usuarios del Sistema</CardTitle>
          <CardDescription>Lista de todas las cuentas registradas con sus roles asignados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{user.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-3 h-3" />
                      {user.email}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={`${getRoleBadgeColor(user.role)} text-white`}>
                    <Shield className="w-3 h-3 mr-1" />
                    {getRoleLabel(user.role)}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteUser(user.id)}
                      disabled={user.role === "admin"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Información de Seguridad</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-blue-800 space-y-2">
          <p>• Los roles determinan los permisos de acceso en el sistema</p>
          <p>• Los usuarios solo pueden iniciar sesión con las credenciales asignadas por el administrador</p>
          <p>• Las contraseñas iniciales deben ser cambiadas en el primer inicio de sesión</p>
          <p>• Solo los administradores pueden crear, editar o eliminar cuentas de usuario</p>
        </CardContent>
      </Card>
    </div>
  )
}
