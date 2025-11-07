"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface PageHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  const router = useRouter()

  return (
    <div className="space-y-4">
      {/* Navigation Buttons */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>
        <Button variant="outline" size="sm" asChild className="bg-transparent">
          <Link href="/dashboard">
            <Home className="w-4 h-4 mr-2" />
            Menú Principal
          </Link>
        </Button>
      </div>

      {/* Title and Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
          {description && <p className="text-muted-foreground mt-1">{description}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    </div>
  )
}
