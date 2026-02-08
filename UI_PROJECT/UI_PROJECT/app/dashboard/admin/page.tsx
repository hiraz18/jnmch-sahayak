"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { DashboardShell } from "@/components/dashboard-shell"
import { VipBadge, SeverityBadge, StatusBadge } from "@/components/severity-badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table"
import {
  BarChart3, Users, AlertTriangle, Activity,
  Shield, UserCog, FileSearch, Stethoscope,
  Crown, Clock, Building, TrendingUp,
  User,
} from "lucide-react"
import {
  mockTokens, mockEmergencyTokens, mockPatients,
  mockAuditLogs, departments, sortQueue,
} from "@/lib/mock-data"

const navItems = [
  { href: "/dashboard/admin", label: "Overview", icon: BarChart3 },
  { href: "/dashboard/admin", label: "Analytics", icon: TrendingUp },
  { href: "/dashboard/admin", label: "Staff", icon: UserCog },
  { href: "/dashboard/admin", label: "Assignments", icon: Stethoscope },
  { href: "/dashboard/admin", label: "Audit Logs", icon: FileSearch },
]

const sorted = sortQueue(mockTokens)
const amuPatients = mockPatients.filter((p) => p.isVip)
const generalPatients = mockPatients.filter((p) => !p.isVip)

export default function AdminDashboard() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <DashboardShell role="admin" roleBadge="Admin Dashboard" navItems={navItems}>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("admin.overview")}</h1>
          <p className="text-sm text-muted-foreground">Live hospital monitoring and management</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">{t("admin.overview")}</TabsTrigger>
            <TabsTrigger value="analytics">{t("admin.analytics")}</TabsTrigger>
            <TabsTrigger value="staff">{t("admin.staff")}</TabsTrigger>
            <TabsTrigger value="assignments">{t("admin.assignments")}</TabsTrigger>
            <TabsTrigger value="audit">{t("admin.audit")}</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="flex flex-col gap-6 mt-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{mockTokens.length}</p>
                    <p className="text-xs text-muted-foreground">Total Tokens Today</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-destructive/20">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{mockEmergencyTokens.length}</p>
                    <p className="text-xs text-muted-foreground">Emergencies</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                    <Crown className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{amuPatients.length}</p>
                    <p className="text-xs text-muted-foreground">AMU VIP Patients</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                    <Activity className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{generalPatients.length}</p>
                    <p className="text-xs text-muted-foreground">General Patients</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Hospital Load Heatmap */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Building className="h-4 w-4" /> Department Load</CardTitle>
                <CardDescription>Current patient distribution across departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {departments.slice(0, 6).map((dept) => {
                    const count = mockTokens.filter((t) => t.department === dept).length
                    const load = Math.min(100, count * 20 + Math.floor(Math.random() * 40))
                    return (
                      <div key={dept} className="flex items-center gap-3">
                        <span className="text-sm w-36 shrink-0">{dept}</span>
                        <Progress value={load} className="flex-1 h-3" />
                        <span className="text-xs text-muted-foreground w-12 text-right">{load}%</span>
                        {load > 80 && <Badge className="bg-destructive text-destructive-foreground text-[10px]">High</Badge>}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Live Queue Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Live Queue (Priority Sorted)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Token</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>VIP</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sorted.map((tok) => (
                        <TableRow key={tok.id} className={tok.severity === "emergency" ? "bg-destructive/5" : ""}>
                          <TableCell className="font-mono font-medium">{tok.tokenNumber}</TableCell>
                          <TableCell>{tok.patientName}</TableCell>
                          <TableCell><SeverityBadge severity={tok.severity} /></TableCell>
                          <TableCell>{tok.isVip ? <VipBadge /> : <span className="text-xs text-muted-foreground">-</span>}</TableCell>
                          <TableCell className="text-sm">{tok.department}</TableCell>
                          <TableCell><StatusBadge status={tok.status} /></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="flex flex-col gap-6 mt-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">AMU vs General Patients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium flex items-center gap-1"><Crown className="h-3.5 w-3.5" /> AMU VIP</span>
                        <span className="text-sm font-bold">{amuPatients.length}</span>
                      </div>
                      <Progress value={(amuPatients.length / mockPatients.length) * 100} className="h-3" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium flex items-center gap-1"><User className="h-3.5 w-3.5" /> General</span>
                        <span className="text-sm font-bold">{generalPatients.length}</span>
                      </div>
                      <Progress value={(generalPatients.length / mockPatients.length) * 100} className="h-3" />
                    </div>
                  </div>
                  <div className="mt-4 rounded-lg bg-muted p-3">
                    <p className="text-xs text-muted-foreground">
                      Priority Rule: Medical severity always overrides VIP status. VIP priority applies only within the same severity tier.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Severity Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  {(["emergency", "high", "normal"] as const).map((sev) => {
                    const count = mockTokens.filter((t) => t.severity === sev).length
                    return (
                      <div key={sev} className="flex items-center gap-3 mb-3">
                        <SeverityBadge severity={sev} />
                        <Progress value={(count / mockTokens.length) * 100} className="flex-1 h-3" />
                        <span className="text-sm font-bold w-6 text-right">{count}</span>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Clock className="h-4 w-4" /> Hourly Patient Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1 h-32">
                  {[3, 5, 8, 12, 15, 18, 14, 10, 7, 4, 6, 9].map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-t bg-primary/80" style={{ height: `${(val / 18) * 100}%` }} />
                      <span className="text-[10px] text-muted-foreground">{8 + i}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">Patients per hour (8 AM - 7 PM)</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Staff Management */}
          <TabsContent value="staff" className="flex flex-col gap-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t("admin.staff")}</CardTitle>
                <CardDescription>Manage hospital staff and roles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: "Dr. Anwar", role: "Doctor", dept: "General Medicine", active: true },
                        { name: "Dr. Mehra", role: "Doctor", dept: "Cardiology", active: true },
                        { name: "Dr. Gupta", role: "Doctor", dept: "Orthopedics", active: false },
                        { name: "Nurse Priya", role: "Nurse", dept: "General Medicine", active: true },
                        { name: "Nurse Fatima", role: "Nurse", dept: "Emergency", active: true },
                        { name: "Pharmacist Zubair", role: "Pharmacy", dept: "Pharmacy", active: true },
                      ].map((staff) => (
                        <TableRow key={staff.name}>
                          <TableCell className="font-medium">{staff.name}</TableCell>
                          <TableCell><Badge variant="outline">{staff.role}</Badge></TableCell>
                          <TableCell className="text-sm">{staff.dept}</TableCell>
                          <TableCell>
                            <Badge className={staff.active ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}>
                              {staff.active ? "Active" : "Off-duty"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Doctor Assignments */}
          <TabsContent value="assignments" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t("admin.assignments")}</CardTitle>
                <CardDescription>Assign doctors to patients</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label>Doctor</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select doctor" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="anwar">Dr. Anwar - General Medicine</SelectItem>
                        <SelectItem value="mehra">Dr. Mehra - Cardiology</SelectItem>
                        <SelectItem value="gupta">Dr. Gupta - Orthopedics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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
                </div>
                <Button className="w-fit">Assign Doctor</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs */}
          <TabsContent value="audit" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4" /> {t("admin.audit")}</CardTitle>
                <CardDescription>Full system activity log</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Details</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockAuditLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="text-xs font-mono whitespace-nowrap">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px]">{log.action}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{log.user}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="text-[10px]">{log.role}</Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground max-w-xs truncate">{log.details}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
