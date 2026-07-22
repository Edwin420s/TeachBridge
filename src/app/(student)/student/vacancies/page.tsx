import { prisma } from "@/lib/prisma"
import { VacancySearch } from "@/components/vacancy/vacancy-search"
import { VacancyCard } from "@/components/vacancy/vacancy-card"

export default async function VacanciesPage({
  searchParams,
}: {
  searchParams: { search?: string; county?: string; category?: string; page?: string }
}) {
  const page = parseInt(searchParams.page || "1")
  const limit = 10
  const where: any = { status: "PUBLISHED" }
  if (searchParams.search) where.title = { contains: searchParams.search, mode: "insensitive" }
  if (searchParams.county) where.institution = { ...where.institution, county: searchParams.county }
  if (searchParams.category) where.category = searchParams.category

  const [vacancies, total] = await Promise.all([
    prisma.vacancy.findMany({
      where,
      include: { institution: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.vacancy.count({ where }),
  ])

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Available Placements</h1>
      <VacancySearch />
      <div className="grid gap-4 mt-6">
        {vacancies.map((vacancy) => (
          <VacancyCard key={vacancy.id} vacancy={vacancy} />
        ))}
      </div>
      {/* Pagination */}
      <div className="flex justify-between mt-8">
        {page > 1 && (
          <a href={`/student/vacancies?page=${page - 1}`} className="text-primary font-semibold">Previous</a>
        )}
        {page * limit < total && (
          <a href={`/student/vacancies?page=${page + 1}`} className="text-primary font-semibold ml-auto">Next</a>
        )}
      </div>
    </div>
  )
}