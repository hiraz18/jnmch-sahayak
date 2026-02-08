"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { SiteHeader } from "@/components/site-header"
import { SupportWidget } from "@/components/support-widget"
import { SeverityBadge } from "@/components/severity-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { symptoms, triageSeverity, type Severity } from "@/lib/mock-data"
import { AlertTriangle, ArrowLeft, Zap, Clock, MapPin } from "lucide-react"

export default function EmergencyPage() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<string[]>([])
  const [token, setToken] = useState<{ number: string; severity: Severity } | null>(null)
  const [generating, setGenerating] = useState(false)

  const toggle = useCallback((name: string) => {
    setSelected((prev) => prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name])
  }, [])

  function generate() {
    if (selected.length === 0) return
    setGenerating(true)
    setTimeout(() => {
      const severity = triageSeverity(selected)
      const num = `EMR-${String(Math.floor(Math.random() * 900) + 100)}`
      setToken({ number: num, severity })
      setGenerating(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 px-4 py-8 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> {t("common.back")}
          </Link>

          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 animate-pulse-emergency">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{t("emergency.title")}</h1>
              <p className="text-sm text-muted-foreground">{t("emergency.subtitle")}</p>
            </div>
          </div>

          {!token ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t("emergency.description")}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-destructive flex items-center gap-1.5">
                    <Zap className="h-4 w-4" /> Critical Symptoms
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2 mt-2">
                    {symptoms.filter((s) => s.severity === "emergency").map((s) => (
                      <label key={s.name} className="flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 cursor-pointer hover:bg-destructive/10 transition-colors">
                        <Checkbox checked={selected.includes(s.name)} onCheckedChange={() => toggle(s.name)} />
                        <span className="text-sm font-medium">{s.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-warning flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" /> High Priority Symptoms
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2 mt-2">
                    {symptoms.filter((s) => s.severity === "high").map((s) => (
                      <label key={s.name} className="flex items-center gap-2 rounded-lg border border-warning/20 bg-warning/5 p-3 cursor-pointer hover:bg-warning/10 transition-colors">
                        <Checkbox checked={selected.includes(s.name)} onCheckedChange={() => toggle(s.name)} />
                        <span className="text-sm font-medium">{s.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
                    Other Symptoms
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2 mt-2">
                    {symptoms.filter((s) => s.severity === "normal").map((s) => (
                      <label key={s.name} className="flex items-center gap-2 rounded-lg border p-3 cursor-pointer hover:bg-accent transition-colors">
                        <Checkbox checked={selected.includes(s.name)} onCheckedChange={() => toggle(s.name)} />
                        <span className="text-sm font-medium">{s.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {selected.length > 0 && (
                  <div className="rounded-lg bg-muted p-3 flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">Triage Assessment:</span>
                    <SeverityBadge severity={triageSeverity(selected)} />
                  </div>
                )}

                <Button
                  size="lg"
                  disabled={selected.length === 0 || generating}
                  onClick={generate}
                  className="w-full gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  <AlertTriangle className="h-5 w-5" />
                  {generating ? t("emergency.generating") : t("emergency.oneTap")}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-2 border-destructive/30">
              <CardContent className="flex flex-col items-center gap-6 p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 animate-pulse-emergency">
                  <AlertTriangle className="h-10 w-10 text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Emergency Token Generated</p>
                  <p className="text-4xl font-bold text-foreground animate-counter-tick">{token.number}</p>
                </div>
                <SeverityBadge severity={token.severity} />
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> Estimated response: Immediate</div>
                  <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Report to Emergency Wing, Ground Floor</div>
                </div>
                <p className="text-xs text-muted-foreground max-w-sm">
                  Your emergency token has been registered. Please proceed to the Emergency Wing immediately.
                  Medical staff has been alerted.
                </p>
                <Button variant="outline" onClick={() => { setToken(null); setSelected([]) }}>
                  Report Another Emergency
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <SupportWidget />
    </div>
  )
}
