"use client"

import { useState } from "react"
import {
  Bell,
  Moon,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Globe,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface SettingItem {
  label: string
  icon: typeof Bell
  type: "toggle" | "link"
  defaultValue?: boolean
}

const settingGroups: { title: string; items: SettingItem[] }[] = [
  {
    title: "Preferences",
    items: [
      { label: "Notifications", icon: Bell, type: "toggle", defaultValue: true },
      { label: "Dark Mode", icon: Moon, type: "toggle", defaultValue: false },
      { label: "Language", icon: Globe, type: "link" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Privacy & Security", icon: Shield, type: "link" },
      { label: "Help Center", icon: HelpCircle, type: "link" },
    ],
  },
]

function ToggleSwitch({
  enabled,
  onToggle,
}: {
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
        enabled ? "bg-primary" : "bg-muted"
      }`}
    >
      <span
        className={`inline-block size-4 rounded-full bg-card shadow-sm transition-transform ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  )
}

export function SettingsScreen() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    Notifications: true,
    "Dark Mode": false,
  })

  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4">
      {/* Profile card */}
      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
        <Avatar className="size-14">
          <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
            JD
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-base font-semibold text-card-foreground">
            John Doe
          </span>
          <span className="text-sm text-muted-foreground">
            john.doe@email.com
          </span>
        </div>
      </div>

      {/* Setting groups */}
      {settingGroups.map((group) => (
        <div key={group.title}>
          <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {group.title}
          </h2>
          <div className="divide-y divide-border rounded-xl border border-border bg-card">
            {group.items.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                      <Icon className="size-4 text-secondary-foreground" />
                    </div>
                    <span className="text-sm font-medium text-card-foreground">
                      {item.label}
                    </span>
                  </div>
                  {item.type === "toggle" ? (
                    <ToggleSwitch
                      enabled={toggles[item.label] ?? false}
                      onToggle={() =>
                        setToggles((prev) => ({
                          ...prev,
                          [item.label]: !prev[item.label],
                        }))
                      }
                    />
                  ) : (
                    <ChevronRight className="size-4 text-muted-foreground" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {/* Sign out */}
      <button className="flex items-center justify-center gap-2 rounded-xl border border-destructive/20 bg-card py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/5">
        <LogOut className="size-4" />
        Sign Out
      </button>
    </div>
  )
}
