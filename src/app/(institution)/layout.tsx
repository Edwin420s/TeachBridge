import { InstitutionSidebar } from "@/components/layout/institution-sidebar"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function InstitutionLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user || session.user.role !== "INSTITUTION") redirect("/auth/login")
  return (
    <div className="flex min-h-screen bg-background">
      <InstitutionSidebar />
      <main className="flex-1 lg:ml-64">{children}</main>
    </div>
  )
}