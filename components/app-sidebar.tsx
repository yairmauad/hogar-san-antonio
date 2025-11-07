"use client"

import {
  Home,
  Users,
  Pill,
  Activity,
  Package,
  Megaphone,
  Calendar,
  Bell,
  LogOut,
  ArrowLeft,
  UserCog,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { UserRole } from "@/types/user"

const getNavigationForRole = (role: UserRole) => {
  const baseNavigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home, roles: ["admin", "medical", "home-staff", "family"] },
    { name: "Residentes", href: "/residents", icon: Users, roles: ["admin", "medical", "home-staff"] },
    { name: "Medicamentos", href: "/medications", icon: Pill, roles: ["admin", "medical"] },
    { name: "Signos Vitales", href: "/vitals", icon: Activity, roles: ["admin", "medical", "home-staff"] },
    { name: "Pañales e Insumos", href: "/supplies", icon: Package, roles: ["admin", "medical"] },
    { name: "Anuncios", href: "/announcements", icon: Megaphone, roles: ["admin", "medical", "home-staff"] },
    { name: "Agenda", href: "/schedule", icon: Calendar, roles: ["admin", "medical", "home-staff"] },
    { name: "Notificaciones", href: "/notifications", icon: Bell, roles: ["admin", "medical", "home-staff", "family"] },
  ]

  return baseNavigation.filter((item) => item.roles.includes(role))
}

const adminNavigation = [{ name: "Gestión de Usuarios", href: "/admin/users", icon: UserCog }]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const getRoleLabel = (role: string) => {
    const labels = {
      admin: "Administrador",
      medical: "Personal Médico",
      "home-staff": "Personal del Hogar",
      family: "Familiar",
    }
    return labels[role as keyof typeof labels] || role
  }

  const navigation = user ? getNavigationForRole(user.role) : []

  return (
    <div className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      <div className="p-4 sm:p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-base sm:text-lg">HS</span>
          </div>
          <div>
            <h2 className="font-bold text-sidebar-foreground text-sm sm:text-base">Hogar San Antonio</h2>
            <p className="text-xs text-sidebar-foreground/60">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 border-b border-sidebar-border">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent text-xs sm:text-sm"
          onClick={() => router.push("/dashboard")}
        >
          <ArrowLeft className="w-4 h-4" />
          Menú Principal
        </Button>
      </div>

      <nav className="flex-1 p-3 sm:p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-colors text-sm ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{item.name}</span>
            </Link>
          )
        })}

        {user?.role === "admin" && (
          <>
            <div className="pt-3 sm:pt-4 pb-2 px-3 sm:px-4">
              <p className="text-xs font-semibold text-sidebar-foreground/50 uppercase">Administración</p>
            </div>
            {adminNavigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-colors text-sm ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </>
        )}
      </nav>

      <div className="p-3 sm:p-4 border-t border-sidebar-border space-y-3">
        <div className="flex items-center gap-2 sm:gap-3 px-2">
          <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
            <AvatarFallback className="bg-blue-500 text-white text-sm">
              {user?.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">{user?.role && getRoleLabel(user.role)}</p>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent text-xs sm:text-sm"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  )
}
