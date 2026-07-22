import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { InstitutionDashboardContent } from "@/components/dashboard/institution-dashboard-content"

export default async function InstitutionDashboardPage() {
  const session = await auth()
  if (!session?.user || session.user.role !== "INSTITUTION") redirect("/auth/login")

  const institution = await prisma.institution.findUnique({
    where: { userId: session.user.id },
    include: {
      vacancies: {
        include: { applications: true },
        orderBy: { createdAt: "desc" },
      },
    },
  })

  if (!institution) redirect("/auth/login")

  const allApplications = institution.vacancies.flatMap((v) => v.applications)
  const recentApplications = await prisma.application.findMany({
    where: { vacancy: { institutionId: institution.id } },
    include: {
      student: { include: { user: { select: { name: true, email: true } } } },
      vacancy: true,
    },
    orderBy: { appliedAt: "desc" },
    take: 10,
  })

  return (
    <InstitutionDashboardContent
      institution={institution}
      applications={recentApplications}
      stats={{
        postedVacancies: institution.vacancies.length,
        totalApplicants: allApplications.length,
        shortlisted: allApplications.filter((a) => a.status === "SHORTLISTED").length,
        accepted: allApplications.filter((a) => a.status === "ACCEPTED").length,
      }}
    />
  )
}