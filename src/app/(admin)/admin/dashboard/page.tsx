import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { AdminDashboardContent } from "@/components/dashboard/admin-dashboard-content"

export default async function AdminDashboardPage() {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") redirect("/auth/login")

  const [
    totalStudents,
    totalInstitutions,
    totalVacancies,
    totalApplications,
    pendingVerifications,
  ] = await Promise.all([
    prisma.student.count(),
    prisma.institution.count(),
    prisma.vacancy.count(),
    prisma.application.count(),
    prisma.institution.count({ where: { verificationStatus: "PENDING" } }),
  ])

  const recentUsers = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { student: true, institution: true },
  })

  const pendingInstitutions = await prisma.institution.findMany({
    where: { verificationStatus: "PENDING" },
    include: { user: { select: { name: true, email: true } } },
    take: 5,
  })

  return (
    <AdminDashboardContent
      stats={{
        totalStudents,
        totalInstitutions,
        totalVacancies,
        totalApplications,
        pendingVerifications,
      }}
      recentUsers={recentUsers}
      pendingInstitutions={pendingInstitutions}
    />
  )
}