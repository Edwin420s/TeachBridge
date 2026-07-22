import { prisma } from "@/lib/prisma"
import { AdminVacancyTable } from "@/components/admin/vacancy-table"

export default async function AdminVacanciesPage() {
  const vacancies = await prisma.vacancy.findMany({
    include: { institution: true },
    orderBy: { createdAt: "desc" },
  })
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">All Vacancies</h1>
      <AdminVacancyTable vacancies={vacancies} />
    </div>
  )
}