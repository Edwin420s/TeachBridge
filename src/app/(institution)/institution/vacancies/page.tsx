import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function InstitutionVacanciesPage() {
  const session = await auth()
  const institution = await prisma.institution.findUnique({ where: { userId: session?.user.id } })
  const vacancies = await prisma.vacancy.findMany({
    where: { institutionId: institution?.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { applications: true } } },
  })

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-headline text-2xl font-semibold">My Vacancies</h1>
        <Button asChild>
          <Link href="/institution/vacancies/create">Post New Vacancy</Link>
        </Button>
      </div>
      <div className="grid gap-4">
        {vacancies.map((vac) => (
          <div key={vac.id} className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <h3 className="font-bold">{vac.title}</h3>
              <p className="text-sm text-muted-foreground">{vac._count.applications} applicants</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/institution/vacancies/${vac.id}/edit`}>Edit</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/institution/applicants?vacancyId=${vac.id}`}>View Applicants</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}