"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { DashboardShell } from "@/components/dashboard-shell"
import { StatusBadge, VipBadge } from "@/components/severity-badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Pill, ClipboardList, CheckCircle, User,
  Clock, Package,
} from "lucide-react"
import { mockPrescriptions, mockPatients } from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/pharmacy", label: "Prescriptions", icon: ClipboardList },
  { href: "/dashboard/pharmacy", label: "Dispense", icon: Package },
]

export default function PharmacyDashboard() {
  const { t } = useLanguage()
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions)
  const [activeTab, setActiveTab] = useState("feed")

  function updateStatus(id: string, status: "ready" | "dispensed") {
    setPrescriptions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    )
  }

  const pending = prescriptions.filter((p) => p.status === "pending")
  const ready = prescriptions.filter((p) => p.status === "ready")
  const dispensed = prescriptions.filter((p) => p.status === "dispensed")

  return (
    <DashboardShell role="pharmacy" roleBadge="Pharmacy Panel" navItems={navItems}>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("pharmacy.prescriptions")}</h1>
          <p className="text-sm text-muted-foreground">Real-time prescription feed and dispensing</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pending.length}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{ready.length}</p>
                <p className="text-xs text-muted-foreground">Ready</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{dispensed.length}</p>
                <p className="text-xs text-muted-foreground">Dispensed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="feed">All Prescriptions</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({ready.length})</TabsTrigger>
          </TabsList>

          {["feed", "pending", "ready"].map((tab) => {
            const list = tab === "pending" ? pending : tab === "ready" ? ready : prescriptions
            return (
              <TabsContent key={tab} value={tab} className="flex flex-col gap-3 mt-4">
                {list.length === 0 ? (
                  <Card><CardContent className="p-8 text-center text-muted-foreground">No prescriptions</CardContent></Card>
                ) : list.map((rx) => {
                  const patient = mockPatients.find((p) => p.id === rx.patientId)
                  return (
                    <Card key={rx.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                              <User className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{rx.patientName}</span>
                                {patient?.isVip && <VipBadge />}
                              </div>
                              <p className="text-xs text-muted-foreground">by {rx.doctorName}</p>
                            </div>
                          </div>
                          <StatusBadge status={rx.status} />
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3 mb-3">
                          {rx.medicines.map((med, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm py-0.5">
                              <Pill className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                              <span className="font-medium">{med.name}</span>
                              <span className="text-muted-foreground text-xs">- {med.dosage} ({med.duration})</span>
                            </div>
                          ))}
                        </div>
                        {rx.notes && <p className="text-xs text-muted-foreground italic mb-3">{rx.notes}</p>}
                        <div className="flex gap-2">
                          {rx.status === "pending" && (
                            <Button size="sm" onClick={() => updateStatus(rx.id, "ready")} className="gap-1 bg-primary text-primary-foreground">
                              <Package className="h-3.5 w-3.5" /> Mark Ready
                            </Button>
                          )}
                          {rx.status === "ready" && (
                            <Button size="sm" onClick={() => updateStatus(rx.id, "dispensed")} className="gap-1 bg-success text-success-foreground hover:bg-success/90">
                              <CheckCircle className="h-3.5 w-3.5" /> Dispense
                            </Button>
                          )}
                          {rx.status === "dispensed" && (
                            <Badge className="bg-success/10 text-success">Dispensed</Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </DashboardShell>
  )
}
