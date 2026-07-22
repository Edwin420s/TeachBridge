"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { getInitials } from "@/lib/utils"

export function Navbar() {
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()

  const dashboardLink = session?.user?.role === "ADMIN"
    ? "/admin/dashboard"
    : session?.user?.role === "INSTITUTION"
    ? "/institution/dashboard"
    : "/student/dashboard"

  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl filled">school</span>
          <span className="font-headline text-2xl font-bold text-secondary">TeachBridge</span>
        </Link>

        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm font-semibold text-primary border-b-2 border-primary pb-1">Home</Link>
          <Link href="/for-students" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">For Students</Link>
          <Link href="/for-schools" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">For Schools</Link>
          <Link href="/about" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">About Us</Link>
          <Link href="/contact" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="material-symbols-outlined text-muted-foreground hover:bg-primary/5 p-2 rounded-lg transition-all"
          >
            {theme === "dark" ? "light_mode" : "dark_mode"}
          </button>
          {session?.user ? (
            <Link href={dashboardLink}>
              <Avatar className="h-9 w-9 border-2 border-primary-fixed">
                <AvatarImage src={session.user.image || ""} />
                <AvatarFallback className="bg-primary text-white text-sm">
                  {getInitials(session.user.name || "U")}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Button asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}