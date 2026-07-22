import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { StudentDashboardContent } from "@/components/dashboard/student-dashboard-content"

export default async function StudentDashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/auth/login")

  const student = await prisma.student.findUnique({
    where: { userId: session.user.id },
    include: {
      applications: {
        include: { vacancy: { include: { institution: true } } },
        orderBy: { appliedAt: "desc" },
      },
      savedVacancies: true,
    },
  })

  if (!student) redirect("/auth/login")

  const vacancies = await prisma.vacancy.findMany({
    where: { status: "PUBLISHED" },
    include: { institution: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  })

  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  })

  const stats = {
    submitted: student.applications.length,
    accepted: student.applications.filter((a) => a.status === "ACCEPTED").length,
    pending: student.applications.filter((a) => a.status === "PENDING").length,
    profileComplete: student.profileComplete,
  }

  return (
    <StudentDashboardContent
      student={student}
      vacancies={vacancies}
      notifications={notifications}
      stats={stats}
      userName={session.user.name || "Student"}
    />
  )
}