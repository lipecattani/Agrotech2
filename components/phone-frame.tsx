"use client"

import type { ReactNode } from "react"

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <div className="relative mx-auto h-[812px] w-[375px] overflow-hidden rounded-[3rem] border-[12px] border-foreground/90 bg-background shadow-2xl">
        {/* Notch */}
        <div className="absolute left-1/2 top-0 z-50 h-7 w-36 -translate-x-1/2 rounded-b-2xl bg-foreground/90" />
        {/* Screen content */}
        <div className="flex h-full flex-col overflow-hidden">
          {children}
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 z-50 h-1 w-32 -translate-x-1/2 rounded-full bg-foreground/30" />
      </div>
    </div>
  )
}
