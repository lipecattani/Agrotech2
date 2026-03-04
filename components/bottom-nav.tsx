"use client"

import { MessageCircle, Lightbulb, Settings, Database } from "lucide-react"
import { cn } from "@/lib/utils"

export type TabId = "chat" | "crm" | "insights" | "settings"

interface BottomNavProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

const tabs: { id: TabId; label: string; icon: typeof MessageCircle }[] = [
  { id: "chat", label: "Chat", icon: MessageCircle },
  { id: "crm", label: "CRM", icon: Database },
  { id: "insights", label: "Insights", icon: Lightbulb },
  { id: "settings", label: "Settings", icon: Settings },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="flex items-center justify-around border-t border-border bg-card pb-6 pt-2">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-label={tab.label}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon
              className={cn(
                "size-6 transition-all",
                isActive && "scale-110"
              )}
              strokeWidth={isActive ? 2.5 : 1.8}
            />
            <span
              className={cn(
                "text-[11px] leading-tight",
                isActive ? "font-semibold" : "font-medium"
              )}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
