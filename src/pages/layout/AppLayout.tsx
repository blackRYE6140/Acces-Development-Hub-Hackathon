import type React from "react"
import { Header } from "@/pages/layout/Header"
import { Sidebar } from "@/pages/layout/Sidebar"

export function AppLayout({ children , title }: { children: React.ReactNode, title: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1">
        <Sidebar className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r bg-background lg:block" />
        <div className="flex w-full flex-1 flex-col lg:pl-64">
          <Header title={title}  />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}

