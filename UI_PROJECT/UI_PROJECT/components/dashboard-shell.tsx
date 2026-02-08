"use client"

import React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LanguageSwitcher } from "@/components/language-switcher"
import { SupportWidget } from "@/components/support-widget"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Heart, Menu, LogOut, AlertTriangle } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useState } from "react"

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

interface DashboardShellProps {
  children: React.ReactNode
  role: string
  roleBadge: string
  navItems: NavItem[]
}

export function DashboardShell({ children, role, roleBadge, navItems }: DashboardShellProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-sidebar-border px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
          <Heart className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-sidebar-foreground leading-tight">JNMCH</span>
          <span className="text-[10px] text-sidebar-foreground/60 leading-tight">{roleBadge}</span>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-1 p-3">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <div className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${active ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"}`}>
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </div>
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-sidebar-border p-3 flex flex-col gap-2">
        <Link href="/emergency">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors">
            <AlertTriangle className="h-4 w-4" />
            Emergency
          </div>
        </Link>
        <Link href="/">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/50 transition-colors">
            <LogOut className="h-4 w-4" />
            Logout
          </div>
        </Link>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 bg-sidebar-background lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <SidebarContent />
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card/80 backdrop-blur-md px-4 lg:px-6">
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-60 p-0 bg-sidebar-background">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <span className="text-sm font-semibold">{roleBadge}</span>
          </div>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="minimal" />
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
      <SupportWidget />
    </div>
  )
}
