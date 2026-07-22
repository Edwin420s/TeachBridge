import { StudentSidebar } from "@/components/layout/student-sidebar"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user || session.user.role !== "STUDENT") redirect("/auth/login")

  return (
    <div className="flex min-h-screen bg-background">
      <StudentSidebar />
      <main className="flex-1 lg:ml-64">{children}</main>
    </div>
  )
}