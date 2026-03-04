"use client"

import { TrendingUp, Users, Eye, Clock } from "lucide-react"

const stats = [
  {
    label: "Total Views",
    value: "12.4K",
    change: "+14%",
    icon: Eye,
    positive: true,
  },
  {
    label: "Active Users",
    value: "2,847",
    change: "+8%",
    icon: Users,
    positive: true,
  },
  {
    label: "Avg. Session",
    value: "4m 32s",
    change: "-3%",
    icon: Clock,
    positive: false,
  },
  {
    label: "Growth Rate",
    value: "23.5%",
    change: "+5%",
    icon: TrendingUp,
    positive: true,
  },
]

const recentActivity = [
  { label: "New sign-ups today", value: "34" },
  { label: "Messages sent", value: "1,204" },
  { label: "Conversations started", value: "89" },
  { label: "Tasks completed", value: "156" },
]

export function InsightsScreen() {
  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4">
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-3.5"
            >
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-4 text-primary" />
                </div>
              </div>
              <p className="mt-2.5 text-xl font-bold text-card-foreground">
                {stat.value}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
                <span
                  className={
                    stat.positive
                      ? "text-xs font-medium text-emerald-600"
                      : "text-xs font-medium text-red-500"
                  }
                >
                  {stat.change}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-foreground">
          Recent Activity
        </h2>
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {recentActivity.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between px-4 py-3"
            >
              <span className="text-sm text-card-foreground">{item.label}</span>
              <span className="text-sm font-semibold text-primary">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
