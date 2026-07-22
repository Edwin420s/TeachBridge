import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ApplicationsTable } from "@/components/data-tables/applications-table"

export default async function ApplicantsPage({ searchParams }: { searchParams: { vacancyId?: string } }) {
  const session = await auth()
  const institution = await prisma.institution.findUnique({ where: { userId: session?.user.id } })
  const where: any = { vacancy: { institutionId: institution?.id } }
  if (searchParams.vacancyId) where.vacancyId = searchParams.vacancyId

  const applications = await prisma.application.findMany({
    where,
    include: {
      student: { include: { user: { select: { name: true, email: true } } } },
      vacancy: true,
    },
    orderBy: { appliedAt: "desc" },
  })

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Applicants</h1>
      <ApplicationsTable applications={applications} showActions />
    </div>
  )
}