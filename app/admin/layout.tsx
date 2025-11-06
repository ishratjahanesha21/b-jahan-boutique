"use client"

import type React from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppAdminSidebar } from "@/components/admin/app-admin-sidebar"
import { AdminLayoutContent } from "@/components/admin/admin-layout-content"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppAdminSidebar />
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </SidebarProvider>
  )
}
