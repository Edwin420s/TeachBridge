import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ApplicationsTable } from "@/components/data-tables/applications-table"

export default async function ApplicationsPage() {
  const session = await auth()
  const student = await prisma.student.findUnique({ where: { userId: session?.user.id } })
  const applications = await prisma.application.findMany({
    where: { studentId: student?.id },
    include: { vacancy: { include: { institution: true } } },
    orderBy: { appliedAt: "desc" },
  })

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">My Applications</h1>
      <ApplicationsTable applications={applications} />
    </div>
  )
}