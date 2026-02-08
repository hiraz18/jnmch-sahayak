"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/i18n"
import { SiteHeader } from "@/components/site-header"
import { SupportWidget } from "@/components/support-widget"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Heart, ArrowLeft, Crown, UserPlus } from "lucide-react"

type SignupRole = "patient" | "amuStudent" | "amuStaff" | "amuFamily" | "doctor" | "nurse" | "pharmacy"

export default function SignupPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [role, setRole] = useState<SignupRole>("patient")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [enrollmentNo, setEnrollmentNo] = useState("")
  const [facultyNo, setFacultyNo] = useState("")
  const [staffNo, setStaffNo] = useState("")
  const [loading, setLoading] = useState(false)

  const isAmu = role === "amuStudent" || role === "amuStaff" || role === "amuFamily"

  function handleSubmit() {
    if (!name || !phone) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const routeMap: Record<string, string> = {
        patient: "/dashboard/patient",
        amuStudent: "/dashboard/patient",
        amuStaff: "/dashboard/patient",
        amuFamily: "/dashboard/patient",
        doctor: "/dashboard/doctor",
        nurse: "/dashboard/nurse",
        pharmacy: "/dashboard/pharmacy",
      }
      router.push(routeMap[role])
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> {t("common.back")}
          </Link>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">{t("signup.title")}</CardTitle>
              <CardDescription>{t("signup.subtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label>{t("signup.role")}</Label>
                <Select value={role} onValueChange={(v) => setRole(v as SignupRole)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">{t("signup.patient")}</SelectItem>
                    <SelectItem value="amuStudent">{t("signup.amuStudent")}</SelectItem>
                    <SelectItem value="amuStaff">{t("signup.amuStaff")}</SelectItem>
                    <SelectItem value="amuFamily">{t("signup.amuFamily")}</SelectItem>
                    <SelectItem value="doctor">{t("signup.doctor")}</SelectItem>
                    <SelectItem value="nurse">{t("signup.nurse")}</SelectItem>
                    <SelectItem value="pharmacy">{t("signup.pharmacy")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isAmu && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 flex items-center gap-2">
                  <Crown className="h-4 w-4 text-primary" />
                  <span className="text-xs text-primary font-medium">AMU VIP status will be automatically verified</span>
                  <Badge className="ml-auto bg-primary text-primary-foreground text-[10px]">VIP</Badge>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="name">{t("signup.fullName")}</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">{t("signup.email")}</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">{t("signup.phone")}</Label>
                <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
              </div>

              {role === "amuStudent" && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="enrollment">{t("signup.enrollmentNo")}</Label>
                  <Input id="enrollment" value={enrollmentNo} onChange={(e) => setEnrollmentNo(e.target.value)} placeholder="GH-2024-001" />
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="faculty">{t("signup.facultyNo")}</Label>
                    <Input id="faculty" value={facultyNo} onChange={(e) => setFacultyNo(e.target.value)} placeholder="Optional" />
                  </div>
                </div>
              )}

              {role === "amuStaff" && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="staffno">{t("signup.staffNo")}</Label>
                  <Input id="staffno" value={staffNo} onChange={(e) => setStaffNo(e.target.value)} placeholder="AMU-STAFF-042" />
                </div>
              )}

              {role === "amuFamily" && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="linkedstaff">Linked Staff Number</Label>
                  <Input id="linkedstaff" value={staffNo} onChange={(e) => setStaffNo(e.target.value)} placeholder="AMU-STAFF-042" />
                  <p className="text-xs text-muted-foreground">Enter the Staff Number of your AMU family member</p>
                </div>
              )}

              <Button onClick={handleSubmit} disabled={!name || !phone || loading} className="w-full gap-2 mt-2">
                <UserPlus className="h-4 w-4" />
                {loading ? t("common.loading") : t("signup.submit")}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-primary hover:underline">{t("nav.login")}</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <SupportWidget />
    </div>
  )
}
