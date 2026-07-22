import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { ApplyButton } from "@/components/vacancy/apply-button"
import { notFound } from "next/navigation"

export default async function VacancyDetailPage({ params }: { params: { id: string } }) {
  const session = await auth()
  const vacancy = await prisma.vacancy.findUnique({
    where: { id: params.id },
    include: { institution: true },
  })
  if (!vacancy) notFound()

  const alreadyApplied = session?.user
    ? !!(await prisma.application.findUnique({
        where: {
          studentId_vacancyId: {
            studentId: (await prisma.student.findUnique({ where: { userId: session.user.id } }))!.id,
            vacancyId: vacancy.id,
          },
        },
      }))
    : false

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="font-headline text-3xl font-bold mb-2">{vacancy.title}</h1>
      <p className="text-lg text-muted-foreground mb-4">{vacancy.institution.institutionName}</p>
      <div className="flex flex-wrap gap-4 text-sm mb-6">
        <span>{vacancy.location}</span>
        <span>{vacancy.slots} slots</span>
        <span>Deadline: {new Date(vacancy.deadline).toLocaleDateString()}</span>
        <span>{vacancy.isPaid ? "Paid" : "Unpaid"}</span>
      </div>
      <div className="prose max-w-none mb-8">{vacancy.description}</div>
      <div className="mb-8">
        <h3 className="font-semibold mb-2">Requirements</h3>
        <ul className="list-disc list-inside text-muted-foreground">
          {vacancy.requirements.map((req: string, i: number) => (
            <li key={i}>{req}</li>
          ))}
        </ul>
      </div>
      <ApplyButton vacancyId={vacancy.id} alreadyApplied={alreadyApplied} />
    </div>
  )
}