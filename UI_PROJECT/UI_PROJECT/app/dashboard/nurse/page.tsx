"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { DashboardShell } from "@/components/dashboard-shell"
import { SeverityBadge, VipBadge, StatusBadge } from "@/components/severity-badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Users, AlertTriangle, ClipboardList, UserCheck,
  ArrowRightLeft, User, Clock, CheckCircle,
} from "lucide-react"
import { mockTokens, mockEmergencyTokens, sortQueue } from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/nurse", label: "Queue", icon: ClipboardList },
  { href: "/dashboard/nurse", label: "Verify", icon: UserCheck },
  { href: "/dashboard/nurse", label: "Patient Flow", icon: ArrowRightLeft },
]

const sorted = sortQueue(mockTokens.filter((t) => t.status === "waiting" || t.status === "in-progress"))

export default function NurseDashboard() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState("queue")

  return (
    <DashboardShell role="nurse" roleBadge="Nurse Dashboard" navItems={navItems}>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("nurse.queue")}</h1>
          <p className="text-sm text-muted-foreground">Live queue monitoring and patient flow management</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sorted.length}</p>
                <p className="text-xs text-muted-foreground">Total in Queue</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-destructive/20">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockEmergencyTokens.filter((e) => e.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">Active Emergencies</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockTokens.filter((t) => t.status === "completed").length}</p>
                <p className="text-xs text-muted-foreground">Completed Today</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="queue">{t("nurse.queue")}</TabsTrigger>
            <TabsTrigger value="verify">{t("nurse.verify")}</TabsTrigger>
            <TabsTrigger value="flow">{t("nurse.flow")}</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="flex flex-col gap-3 mt-4">
            {/* Emergency patients pinned at top */}
            {mockEmergencyTokens.filter((e) => e.status === "active").map((emr) => (
              <Card key={emr.id} className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-destructive">{emr.tokenNumber}</span>
                      <SeverityBadge severity={emr.severity} />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {emr.symptoms.map((s) => (
                        <Badge key={s} variant="outline" className="text-[10px] border-destructive/30 text-destructive">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  <Button size="sm" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Escalate</Button>
                </CardContent>
              </Card>
            ))}

            {sorted.map((tok) => (
              <Card key={tok.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-bold">
                      {tok.position}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{tok.patientName}</span>
                        {tok.isVip && <VipBadge />}
                        <SeverityBadge severity={tok.severity} />
                      </div>
                      <p className="text-xs text-muted-foreground">{tok.tokenNumber} - {tok.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={tok.status} />
                    <Button variant="outline" size="sm">Call</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="verify" className="flex flex-col gap-3 mt-4">
            <p className="text-sm text-muted-foreground mb-2">Verify patient identity before consultation</p>
            {sorted.map((tok) => (
              <Card key={tok.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className="font-medium text-sm">{tok.patientName}</span>
                      <p className="text-xs text-muted-foreground">{tok.tokenNumber}</p>
                    </div>
                  </div>
                  <Button size="sm" className="gap-1 bg-success text-success-foreground hover:bg-success/90">
                    <UserCheck className="h-3.5 w-3.5" /> Verify
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="flow" className="mt-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card>
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-warning" /> Waiting
                  </h3>
                  <div className="flex flex-col gap-2">
                    {mockTokens.filter((t) => t.status === "waiting").map((tok) => (
                      <div key={tok.id} className="rounded-lg border p-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{tok.patientName}</span>
                          {tok.isVip && <Badge className="text-[9px] h-4 bg-primary text-primary-foreground">VIP</Badge>}
                        </div>
                        <span className="text-muted-foreground">{tok.tokenNumber}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <ArrowRightLeft className="h-4 w-4 text-primary" /> In Progress
                  </h3>
                  <div className="flex flex-col gap-2">
                    {mockTokens.filter((t) => t.status === "in-progress").map((tok) => (
                      <div key={tok.id} className="rounded-lg border border-primary/20 bg-primary/5 p-2 text-xs">
                        <span className="font-medium">{tok.patientName}</span>
                        <br />
                        <span className="text-muted-foreground">{tok.tokenNumber}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-success" /> Completed
                  </h3>
                  <p className="text-xs text-muted-foreground">No completed patients yet today</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
