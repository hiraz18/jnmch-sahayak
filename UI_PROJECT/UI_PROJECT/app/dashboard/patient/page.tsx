"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { DashboardShell } from "@/components/dashboard-shell"
import { SeverityBadge, VipBadge, StatusBadge } from "@/components/severity-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ClipboardList, FileText, History, Calendar,
  Pill, Download, Clock, Hash, Crown,
  Stethoscope, ChevronRight, User,
} from "lucide-react"
import {
  mockTokens, mockReports, mockPrescriptions, mockVisits,
} from "@/lib/mock-data"

const patientId = "p2" // Ayesha Khan (AMU VIP student) for demo
const myTokens = mockTokens.filter((t) => t.patientId === patientId)
const myReports = mockReports.filter((r) => r.patientId === patientId)
const myPrescriptions = mockPrescriptions.filter((p) => p.patientId === patientId)
const myVisits = mockVisits.filter((v) => v.patientId === patientId)

const navItems = [
  { href: "/dashboard/patient", label: "Overview", icon: User },
  { href: "/dashboard/patient", label: "My Tokens", icon: ClipboardList },
  { href: "/dashboard/patient", label: "Reports", icon: FileText },
  { href: "/dashboard/patient", label: "Prescriptions", icon: Pill },
  { href: "/dashboard/patient", label: "History", icon: History },
]

export default function PatientDashboard() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <DashboardShell role="patient" roleBadge="Patient Dashboard" navItems={navItems}>
      <div className="flex flex-col gap-6">
        {/* Welcome header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{t("dashboard.welcome")}, Ayesha Khan</h1>
            <p className="text-sm text-muted-foreground">Here is your health overview for today</p>
          </div>
          <div className="flex items-center gap-2">
            <VipBadge />
            <Badge variant="outline" className="gap-1">
              <Crown className="h-3 w-3" /> AMU Student
            </Badge>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tokens">{t("dashboard.tokens")}</TabsTrigger>
            <TabsTrigger value="reports">{t("dashboard.reports")}</TabsTrigger>
            <TabsTrigger value="prescriptions">{t("dashboard.prescriptions")}</TabsTrigger>
            <TabsTrigger value="history">{t("dashboard.history")}</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="flex flex-col gap-4 mt-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ClipboardList className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{myTokens.length}</p>
                    <p className="text-xs text-muted-foreground">Active Tokens</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                    <FileText className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{myReports.length}</p>
                    <p className="text-xs text-muted-foreground">Reports</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                    <Pill className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{myPrescriptions.length}</p>
                    <p className="text-xs text-muted-foreground">Prescriptions</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                    <Calendar className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{myVisits.length}</p>
                    <p className="text-xs text-muted-foreground">Total Visits</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current queue position */}
            {myTokens.filter((t) => t.status === "waiting").map((tok) => (
              <Card key={tok.id} className="border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-primary" />
                      <span className="font-bold text-lg">{tok.tokenNumber}</span>
                      <SeverityBadge severity={tok.severity} />
                    </div>
                    <StatusBadge status={tok.status} />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1"><Stethoscope className="h-3.5 w-3.5" /> {tok.doctor}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> ~{tok.estimatedWait} {t("queue.minutes")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{t("queue.position")}:</span>
                    <span className="text-sm font-bold text-primary">{tok.position}</span>
                    <Progress value={Math.max(0, 100 - (tok.position * 20))} className="flex-1 h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Tokens */}
          <TabsContent value="tokens" className="flex flex-col gap-3 mt-4">
            {myTokens.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No active tokens</CardContent></Card>
            ) : myTokens.map((tok) => (
              <Card key={tok.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{tok.tokenNumber}</span>
                      <SeverityBadge severity={tok.severity} />
                      <StatusBadge status={tok.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">{tok.department} - {tok.doctor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{t("queue.position")}</p>
                    <p className="text-2xl font-bold text-primary">{tok.position}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports" className="flex flex-col gap-3 mt-4">
            {myReports.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No reports yet</CardContent></Card>
            ) : myReports.map((report) => (
              <Card key={report.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{report.type}</span>
                      <StatusBadge status={report.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">by {report.doctorName} - {new Date(report.createdAt).toLocaleDateString()}</p>
                  </div>
                  {report.status === "completed" && (
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Download className="h-3.5 w-3.5" /> {t("common.download")}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Prescriptions */}
          <TabsContent value="prescriptions" className="flex flex-col gap-3 mt-4">
            {myPrescriptions.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No prescriptions</CardContent></Card>
            ) : myPrescriptions.map((rx) => (
              <Card key={rx.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">by {rx.doctorName}</span>
                    <StatusBadge status={rx.status} />
                  </div>
                  <div className="flex flex-col gap-1">
                    {rx.medicines.map((med, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Pill className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        <span>{med.name}</span>
                        <span className="text-muted-foreground">- {med.dosage} ({med.duration})</span>
                      </div>
                    ))}
                  </div>
                  {rx.notes && <p className="text-xs text-muted-foreground mt-2 italic">{rx.notes}</p>}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* History */}
          <TabsContent value="history" className="flex flex-col gap-3 mt-4">
            {myVisits.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No visit history</CardContent></Card>
            ) : (
              <div className="relative">
                <div className="absolute left-4 top-0 h-full w-px bg-border" />
                {myVisits.map((visit) => (
                  <div key={visit.id} className="relative flex gap-4 pb-6 pl-10">
                    <div className="absolute left-2.5 top-1 h-3 w-3 rounded-full border-2 border-primary bg-card" />
                    <Card className="flex-1">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{visit.diagnosis}</span>
                          <span className="text-xs text-muted-foreground">{visit.date}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{visit.department} - {visit.doctorName}</p>
                        <p className="text-xs text-muted-foreground mt-1 italic">{visit.notes}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
