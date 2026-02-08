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
import { Heart, ArrowLeft, Phone, Shield } from "lucide-react"
import type { UserRole } from "@/lib/mock-data"

export default function LoginPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [role, setRole] = useState<UserRole>("patient")
  const [loading, setLoading] = useState(false)

  function handleSendOtp() {
    if (!phone) return
    setLoading(true)
    setTimeout(() => { setStep("otp"); setLoading(false) }, 1000)
  }

  function handleVerify() {
    if (!otp) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const routes: Record<UserRole, string> = {
        patient: "/dashboard/patient",
        doctor: "/dashboard/doctor",
        nurse: "/dashboard/nurse",
        pharmacy: "/dashboard/pharmacy",
        admin: "/dashboard/admin",
      }
      router.push(routes[role])
    }, 1000)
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
              <CardTitle className="text-xl">{t("login.title")}</CardTitle>
              <CardDescription>{t("login.subtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {step === "phone" ? (
                <>
                  <div className="flex flex-col gap-2">
                    <Label>Login as</Label>
                    <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="patient">{t("signup.patient")}</SelectItem>
                        <SelectItem value="doctor">{t("signup.doctor")}</SelectItem>
                        <SelectItem value="nurse">{t("signup.nurse")}</SelectItem>
                        <SelectItem value="pharmacy">{t("signup.pharmacy")}</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">{t("login.phone")}</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className="pl-10" />
                    </div>
                  </div>
                  <Button onClick={handleSendOtp} disabled={!phone || loading} className="w-full gap-2">
                    <Shield className="h-4 w-4" />
                    {loading ? t("common.loading") : t("login.sendOtp")}
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground text-center">
                    OTP sent to <span className="font-medium text-foreground">{phone}</span>
                  </p>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="otp">{t("login.otp")}</Label>
                    <Input id="otp" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" className="text-center text-lg tracking-widest" maxLength={6} />
                  </div>
                  <Button onClick={handleVerify} disabled={otp.length < 4 || loading} className="w-full">
                    {loading ? t("common.loading") : t("login.verifyOtp")}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setStep("phone")} className="text-xs">
                    Change phone number
                  </Button>
                </>
              )}
              <div className="mt-2 text-center text-sm text-muted-foreground">
                {"Don't have an account? "}
                <Link href="/signup" className="font-medium text-primary hover:underline">
                  {t("nav.signup")}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <SupportWidget />
    </div>
  )
}
