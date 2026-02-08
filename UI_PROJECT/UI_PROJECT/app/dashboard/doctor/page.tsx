"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { DashboardShell } from "@/components/dashboard-shell"
import { SeverityBadge, VipBadge, StatusBadge } from "@/components/severity-badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users, AlertTriangle, ClipboardList, FileText,
  Pill, Stethoscope, User, Clock, Crown,
  Plus, Upload, ChevronRight,
} from "lucide-react"
import {
  mockTokens, mockEmergencyTokens, mockPatients,
  mockPrescriptions, mockReports, sortQueue,
} from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/doctor", label: "Queue", icon: ClipboardList },
  { href: "/dashboard/doctor", label: "Emergency", icon: AlertTriangle },
  { href: "/dashboard/doctor", label: "Patients", icon: Users },
  { href: "/dashboard/doctor", label: "Prescribe", icon: Pill },
  { href: "/dashboard/doctor", label: "Reports", icon: FileText },
]

const sortedQueue = sortQueue(mockTokens.filter((t) => t.status === "waiting" || t.status === "in-progress"))

export default function DoctorDashboard() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState("queue")

  return (
    <DashboardShell role="doctor" roleBadge="Doctor Dashboard" navItems={navItems}>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dr. Anwar</h1>
          <p className="text-sm text-muted-foreground">General Medicine Department</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sortedQueue.length}</p>
                <p className="text-xs text-muted-foreground">In Queue</p>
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
                <p className="text-xs text-muted-foreground">Emergencies</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <Pill className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockPrescriptions.length}</p>
                <p className="text-xs text-muted-foreground">Prescriptions Today</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Crown className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sortedQueue.filter((t) => t.isVip).length}</p>
                <p className="text-xs text-muted-foreground">VIP Patients</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="queue">{t("doctor.queue")}</TabsTrigger>
            <TabsTrigger value="emergency" className="gap-1">
              <AlertTriangle className="h-3.5 w-3.5" /> {t("doctor.emergency")}
            </TabsTrigger>
            <TabsTrigger value="patients">{t("doctor.patients")}</TabsTrigger>
            <TabsTrigger value="prescribe">{t("doctor.prescribe")}</TabsTrigger>
            <TabsTrigger value="reports">{t("doctor.reports")}</TabsTrigger>
          </TabsList>

          {/* Patient Queue - sorted by severity > VIP > wait time */}
          <TabsContent value="queue" className="flex flex-col gap-3 mt-4">
            <p className="text-xs text-muted-foreground">Sorted by: Medical Severity {'>'} AMU VIP {'>'} Wait Time</p>
            {sortedQueue.map((tok) => (
              <Card key={tok.id} className={tok.severity === "emergency" ? "border-destructive/30 bg-destructive/5" : ""}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{tok.patientName}</span>
                        {tok.isVip && <VipBadge />}
                        <SeverityBadge severity={tok.severity} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {tok.tokenNumber} - {tok.department}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={tok.status} />
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Stethoscope className="h-3.5 w-3.5" /> Attend
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Emergency Queue - pinned at top */}
          <TabsContent value="emergency" className="flex flex-col gap-3 mt-4">
            {mockEmergencyTokens.filter((e) => e.status === "active").length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No active emergencies</CardContent></Card>
            ) : mockEmergencyTokens.filter((e) => e.status === "active").map((emr) => (
              <Card key={emr.id} className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg text-destructive">{emr.tokenNumber}</span>
                      <SeverityBadge severity={emr.severity} />
                    </div>
                    <Button size="sm" className="gap-1 bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      <Stethoscope className="h-3.5 w-3.5" /> Respond
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {emr.symptoms.map((s) => (
                      <Badge key={s} variant="outline" className="text-xs border-destructive/30 text-destructive">{s}</Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {new Date(emr.createdAt).toLocaleTimeString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Patients list with VIP tags */}
          <TabsContent value="patients" className="flex flex-col gap-3 mt-4">
            {mockPatients.map((patient) => (
              <Card key={patient.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{patient.name}</span>
                        {patient.isVip && <VipBadge />}
                      </div>
                      <p className="text-xs text-muted-foreground">Age: {patient.age} | {patient.phone}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm"><ChevronRight className="h-4 w-4" /></Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Prescribe form */}
          <TabsContent value="prescribe" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Plus className="h-4 w-4" /> Write Prescription</CardTitle>
                <CardDescription>Create a new prescription for a patient</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Patient</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                    <SelectContent>
                      {mockPatients.map((p) => (
                        <SelectItem key={p.id} value={p.id}>{p.name}{p.isVip ? " (VIP)" : ""}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Medicines</Label>
                  <div className="flex flex-col gap-2">
                    <div className="grid grid-cols-3 gap-2">
                      <Input placeholder="Medicine name" />
                      <Input placeholder="Dosage" />
                      <Input placeholder="Duration" />
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-fit gap-1 bg-transparent"><Plus className="h-3.5 w-3.5" /> Add medicine</Button>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Notes</Label>
                  <Textarea placeholder="Additional notes..." />
                </div>
                <Button className="w-fit gap-2"><Pill className="h-4 w-4" /> Save Prescription</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Upload reports */}
          <TabsContent value="reports" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Upload className="h-4 w-4" /> Upload Report</CardTitle>
                <CardDescription>Upload test reports for patients</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Patient</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                    <SelectContent>
                      {mockPatients.map((p) => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Report Type</Label>
                  <Input placeholder="e.g., Blood Test - CBC" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>File</Label>
                  <div className="rounded-lg border-2 border-dashed p-8 text-center">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Drag and drop or click to upload</p>
                  </div>
                </div>
                <Button className="w-fit gap-2"><Upload className="h-4 w-4" /> Upload Report</Button>
              </CardContent>
            </Card>

            <div className="mt-4 flex flex-col gap-3">
              <h3 className="text-sm font-semibold">Recent Reports</h3>
              {mockReports.map((report) => (
                <Card key={report.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{report.type}</span>
                        <StatusBadge status={report.status} />
                      </div>
                      <p className="text-xs text-muted-foreground">{report.patientName} - {new Date(report.createdAt).toLocaleDateString()}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
