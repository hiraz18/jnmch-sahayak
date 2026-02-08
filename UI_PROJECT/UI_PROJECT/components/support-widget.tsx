"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  X,
  Send,
  HelpCircle,
  AlertTriangle,
  FileText,
  Clock,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

const categories = [
  { icon: FileText, label: "OPD & Tokens", key: "opd" },
  { icon: Clock, label: "Queue & Wait Times", key: "queue" },
  { icon: HelpCircle, label: "Reports & Prescriptions", key: "reports" },
  { icon: AlertTriangle, label: "Emergency Help", key: "emergency" },
]

interface Message {
  id: number
  text: string
  sender: "user" | "bot"
}

export function SupportWidget() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<"menu" | "chat">("menu")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! How can I help you today? You can ask about OPD tokens, queue status, reports, or anything else.",
      sender: "bot",
    },
  ])
  const [input, setInput] = useState("")

  function handleSend() {
    if (!input.trim()) return
    const userMsg: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
    }
    const botMsg: Message = {
      id: messages.length + 2,
      text: "Thank you for reaching out. Our support team has been notified and will assist you shortly. For immediate emergencies, please use the Emergency Access button.",
      sender: "bot",
    }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput("")
  }

  function handleCategory(key: string) {
    if (key === "emergency") {
      return
    }
    setView("chat")
    const botMsg: Message = {
      id: messages.length + 1,
      text: `You selected "${categories.find((c) => c.key === key)?.label}". Please describe your issue and we'll help you right away.`,
      sender: "bot",
    }
    setMessages((prev) => [...prev, botMsg])
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
        aria-label="Open support"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96">
      <Card className="shadow-2xl border-2">
        <CardHeader className="flex flex-row items-center justify-between gap-2 bg-primary pb-3 pt-4 px-4 rounded-t-lg">
          <CardTitle className="text-sm font-semibold text-primary-foreground">
            {t("support.title")}
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => {
              setOpen(false)
              setView("menu")
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {view === "menu" ? (
            <div className="p-4 flex flex-col gap-2">
              <p className="text-xs text-muted-foreground mb-1">
                {t("support.categories")}
              </p>
              {categories.map((cat) =>
                cat.key === "emergency" ? (
                  <Link key={cat.key} href="/emergency">
                    <button className="flex w-full items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-left transition-colors hover:bg-destructive/10">
                      <cat.icon className="h-4 w-4 text-destructive shrink-0" />
                      <span className="flex-1 font-medium text-destructive">
                        {cat.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-destructive/50" />
                    </button>
                  </Link>
                ) : (
                  <button
                    key={cat.key}
                    onClick={() => handleCategory(cat.key)}
                    className="flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-sm text-left transition-colors hover:bg-accent"
                  >
                    <cat.icon className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="flex-1 font-medium">{cat.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                  </button>
                )
              )}
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-full bg-transparent"
                onClick={() => setView("chat")}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                {t("support.chat")}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="h-64 overflow-y-auto p-3 flex flex-col gap-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t p-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type a message..."
                  className="text-xs h-8"
                />
                <Button size="icon" className="h-8 w-8 shrink-0" onClick={handleSend}>
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="px-3 pb-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => setView("menu")}
                >
                  Back to categories
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
