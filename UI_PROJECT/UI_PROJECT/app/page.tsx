"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { SiteHeader } from "@/components/site-header"
import { SupportWidget } from "@/components/support-widget"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  AlertTriangle,
  ClipboardList,
  Shield,
  Bell,
  Crown,
  Languages,
  ArrowRight,
  Phone,
  Clock,
  Users,
  Activity,
} from "lucide-react"

const features = [
  { icon: ClipboardList, titleKey: "features.opd", descKey: "features.opdDesc", color: "bg-primary/10 text-primary" },
  { icon: Shield, titleKey: "features.reports", descKey: "features.reportsDesc", color: "bg-success/10 text-success" },
  { icon: AlertTriangle, titleKey: "features.emergency", descKey: "features.emergencyDesc", color: "bg-destructive/10 text-destructive" },
  { icon: Bell, titleKey: "features.realtime", descKey: "features.realtimeDesc", color: "bg-warning/10 text-warning" },
  { icon: Crown, titleKey: "features.vip", descKey: "features.vipDesc", color: "bg-primary/10 text-primary" },
  { icon: Languages, titleKey: "features.multilingual", descKey: "features.multilingualDesc", color: "bg-success/10 text-success" },
]

const stats = [
  { value: "500+", label: "Daily OPD Patients", icon: Users },
  { value: "24/7", label: "Emergency Access", icon: Clock },
  { value: "50+", label: "Specialist Doctors", icon: Activity },
  { value: "< 2min", label: "Avg Token Time", icon: ClipboardList },
]

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden bg-primary px-4 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.05)_0%,_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <Heart className="h-8 w-8 text-destructive" />
                <span className="text-sm font-medium tracking-wider text-primary-foreground/70 uppercase">
                  JNMCH, AMU Aligarh
                </span>
              </div>
              <h1 className="text-4xl font-bold leading-tight text-primary-foreground lg:text-6xl text-balance">
                {t("hero.title")}
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                {t("hero.subtitle")}
              </p>
              <p className="text-sm text-primary-foreground/60 leading-relaxed max-w-lg">
                {t("hero.description")}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/signup">
                  <Button size="lg" className="gap-2 bg-card text-card-foreground hover:bg-card/90">
                    {t("hero.getStarted")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/emergency">
                  <Button size="lg" className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 animate-pulse-emergency">
                    <AlertTriangle className="h-4 w-4" />
                    {t("hero.emergencyAccess")}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-5 backdrop-blur-sm">
                  <stat.icon className="mb-3 h-6 w-6 text-primary-foreground/60" />
                  <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-xs text-primary-foreground/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground text-balance">Everything You Need for Smarter Healthcare</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              From digital OPD tokens to emergency access, JNMCH Sahayak streamlines every step of your hospital visit.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.titleKey} className="group transition-all hover:shadow-md hover:-translate-y-0.5">
                <CardContent className="flex flex-col gap-3 p-6">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${f.color}`}>
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-foreground">{t(f.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(f.descKey)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-destructive/5 border border-destructive/20 p-8 lg:p-12">
            <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <Phone className="h-8 w-8 text-destructive" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground">Need Immediate Help?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  No login required. Get an emergency token instantly and receive priority care based on medical severity.
                </p>
              </div>
              <Link href="/emergency">
                <Button size="lg" className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  <AlertTriangle className="h-5 w-5" />
                  Emergency Entry
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t bg-card px-4 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-destructive" />
            <span className="text-sm font-semibold text-foreground">JNMCH Sahayak</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Jawaharlal Nehru Medical College Hospital, AMU, Aligarh. Digital Healthcare Access Platform.
          </p>
        </div>
      </footer>

      <SupportWidget />
    </div>
  )
}
