"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/users", label: "Users", icon: "people" },
  { href: "/admin/vacancies", label: "Vacancies", icon: "campaign" },
  { href: "/admin/reports", label: "Reports", icon: "analytics" },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: "history" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
]

export function AdminSidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant/20 py-8 z-50">
      <div className="px-6 mb-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl filled">school</span>
          <span className="font-headline text-2xl font-bold text-secondary">TeachBridge</span>
        </Link>
        <p className="text-xs text-muted-foreground mt-1">Admin Portal</p>
      </div>
      <nav className="flex-1 space-y-1 px-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
              pathname.startsWith(link.href)
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:bg-surface-container-high"
            )}
          >
            <span className="material-symbols-outlined">{link.icon}</span>
            <span className="text-sm font-semibold">{link.label}</span>
          </Link>
        ))}
      </nav>
      <div className="px-4 mt-auto pt-6 border-t border-outline-variant/20">
        <Link href="/auth/logout" className="flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/20 rounded-xl">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-sm font-semibold">Logout</span>
        </Link>
      </div>
    </aside>
  )
}