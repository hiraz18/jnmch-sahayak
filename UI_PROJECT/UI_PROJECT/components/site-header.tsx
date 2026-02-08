"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Heart, Menu, AlertTriangle } from "lucide-react"
import { useState } from "react"

export function SiteHeader() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/login", label: t("nav.login") },
    { href: "/signup", label: t("nav.signup") },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-foreground">
              JNMCH
            </span>
            <span className="text-xs leading-tight text-muted-foreground">
              Sahayak
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button variant="ghost" size="sm">
                {link.label}
              </Button>
            </Link>
          ))}
          <Link href="/emergency">
            <Button
              size="sm"
              className="ml-2 gap-1.5 bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <AlertTriangle className="h-4 w-4" />
              {t("nav.emergency")}
            </Button>
          </Link>
          <div className="ml-2">
            <LanguageSwitcher />
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/emergency">
            <Button
              size="icon"
              className="h-9 w-9 bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <AlertTriangle className="h-4 w-4" />
            </Button>
          </Link>
          <LanguageSwitcher variant="minimal" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="mt-8 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      {link.label}
                    </Button>
                  </Link>
                ))}
                <Link href="/emergency" onClick={() => setOpen(false)}>
                  <Button className="mt-4 w-full gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    <AlertTriangle className="h-4 w-4" />
                    {t("nav.emergency")}
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
