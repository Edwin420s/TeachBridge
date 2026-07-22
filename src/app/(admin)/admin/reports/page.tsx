import { prisma } from "@/lib/prisma"

export default async function ReportsPage() {
  const [
    totalStudents,
    totalInstitutions,
    totalVacancies,
    totalApplications,
    accepted,
  ] = await Promise.all([
    prisma.student.count(),
    prisma.institution.count(),
    prisma.vacancy.count(),
    prisma.application.count(),
    prisma.application.count({ where: { status: "ACCEPTED" } }),
  ])

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Reports & Analytics</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <p className="text-sm text-muted-foreground">Total Students</p>
          <p className="text-3xl font-bold text-primary">{totalStudents}</p>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <p className="text-sm text-muted-foreground">Institutions</p>
          <p className="text-3xl font-bold text-secondary">{totalInstitutions}</p>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <p className="text-sm text-muted-foreground">Vacancies</p>
          <p className="text-3xl font-bold">{totalVacancies}</p>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <p className="text-sm text-muted-foreground">Accepted Placements</p>
          <p className="text-3xl font-bold text-green-600">{accepted}</p>
        </div>
      </div>
      {/* Placeholder for charts */}
      <div className="mt-12 bg-surface-container-lowest p-8 rounded-xl text-center text-muted-foreground">
        Detailed charts coming soon (Recharts ready).
      </div>
    </div>
  )
}