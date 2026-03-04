"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface AppHeaderProps {
  title: string
  userName?: string
}

export function AppHeader({ title, userName = "John Doe" }: AppHeaderProps) {
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-4 pb-3 pt-10">
      <h1 className="text-lg font-semibold text-card-foreground">{title}</h1>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          {userName}
        </span>
        <Avatar className="size-9">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
