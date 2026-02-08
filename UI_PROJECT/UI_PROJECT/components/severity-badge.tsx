"use client"

import { Badge } from "@/components/ui/badge"
import { AlertTriangle, ArrowUp, Minus, Crown } from "lucide-react"
import type { Severity } from "@/lib/mock-data"

export function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === "emergency") {
    return (
      <Badge className="gap-1 bg-destructive text-destructive-foreground border-destructive">
        <AlertTriangle className="h-3 w-3" />
        Emergency
      </Badge>
    )
  }
  if (severity === "high") {
    return (
      <Badge className="gap-1 bg-warning text-warning-foreground border-warning">
        <ArrowUp className="h-3 w-3" />
        High
      </Badge>
    )
  }
  return (
    <Badge variant="secondary" className="gap-1">
      <Minus className="h-3 w-3" />
      Normal
    </Badge>
  )
}

export function VipBadge() {
  return (
    <Badge className="gap-1 bg-primary text-primary-foreground border-primary">
      <Crown className="h-3 w-3" />
      AMU VIP
    </Badge>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    waiting: "bg-warning/10 text-warning border-warning/30",
    "in-progress": "bg-primary/10 text-primary border-primary/30",
    completed: "bg-success/10 text-success border-success/30",
    cancelled: "bg-destructive/10 text-destructive border-destructive/30",
    active: "bg-destructive/10 text-destructive border-destructive/30",
    resolved: "bg-success/10 text-success border-success/30",
    pending: "bg-warning/10 text-warning border-warning/30",
    ready: "bg-primary/10 text-primary border-primary/30",
    dispensed: "bg-success/10 text-success border-success/30",
  }

  return (
    <Badge variant="outline" className={styles[status] || ""}>
      {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
    </Badge>
  )
}
