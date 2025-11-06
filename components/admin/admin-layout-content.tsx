"use client" // This component needs to be a client component

import type React from "react"
import { SidebarInset, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Bell, UserCircle } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { state, isMobile } = useSidebar() // Now useSidebar is called within SidebarProvider

  // Define dynamic margin classes based on sidebar state
  const mainContentMarginClass = isMobile
    ? "ml-0" // No margin on mobile, as it's an offcanvas sheet
    : state === "expanded"
      ? "md:ml-[16rem]" // Matches SIDEBAR_WIDTH (16rem)
      : "md:ml-[3rem]" // Matches SIDEBAR_WIDTH_ICON (3rem)

  return (
    <SidebarInset className={cn(mainContentMarginClass, "transition-all duration-200 ease-linear")}>
      <header className="flex h-16 shrink-0 items-center gap-4 border-b px-4 md:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-xl font-bold" style={{ color: "#540808" }}>
          Admin Dashboard
        </h1>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span
              className="absolute top-0 right-0 block h-2 w-2 rounded-full"
              style={{ backgroundColor: "#E08543" }}
            />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/profile">
              <UserCircle className="h-6 w-6" />
              <span className="sr-only">User Profile</span>
            </Link>
          </Button>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">{children}</div>
    </SidebarInset>
  )
}
