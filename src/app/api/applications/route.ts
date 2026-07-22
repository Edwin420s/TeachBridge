import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { applicationSchema } from "@/lib/validations"

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  if (session.user.role === "STUDENT") {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
    })
    if (!student) return NextResponse.json({ message: "Student not found" }, { status: 404 })

    const applications = await prisma.application.findMany({
      where: { studentId: student.id },
      include: { vacancy: { include: { institution: true } } },
      orderBy: { appliedAt: "desc" },
    })
    return NextResponse.json(applications)
  }

  if (session.user.role === "INSTITUTION") {
    const institution = await prisma.institution.findUnique({
      where: { userId: session.user.id },
    })
    if (!institution) return NextResponse.json({ message: "Institution not found" }, { status: 404 })

    const applications = await prisma.application.findMany({
      where: { vacancy: { institutionId: institution.id } },
      include: {
        student: { include: { user: { select: { name: true, email: true } } } },
        vacancy: true,
      },
      orderBy: { appliedAt: "desc" },
    })
    return NextResponse.json(applications)
  }

  return NextResponse.json({ message: "Invalid role" }, { status: 400 })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user || session.user.role !== "STUDENT") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }

  const student = await prisma.student.findUnique({
    where: { userId: session.user.id },
  })

  if (!student) {
    return NextResponse.json({ message: "Student profile not found" }, { status: 404 })
  }

  const body = await req.json()
  const validated = applicationSchema.safeParse(body)

  if (!validated.success) {
    return NextResponse.json(
      { message: "Invalid input", errors: validated.error.flatten() },
      { status: 400 }
    )
  }

  // Check if already applied
  const existing = await prisma.application.findUnique({
    where: {
      studentId_vacancyId: {
        studentId: student.id,
        vacancyId: validated.data.vacancyId,
      },
    },
  })

  if (existing) {
    return NextResponse.json({ message: "You have already applied to this vacancy" }, { status: 409 })
  }

  const application = await prisma.application.create({
    data: {
      studentId: student.id,
      vacancyId: validated.data.vacancyId,
      coverLetter: validated.data.coverLetter,
    },
    include: { vacancy: { include: { institution: true } } },
  })

  // Notify institution
  const vacancy = await prisma.vacancy.findUnique({
    where: { id: validated.data.vacancyId },
    include: { institution: true },
  })

  if (vacancy) {
    await prisma.notification.create({
      data: {
        userId: vacancy.institution.userId,
        title: "New Application",
        message: `${session.user.name} has applied for ${vacancy.title}`,
        type: "APPLICATION",
      },
    })
  }

  return NextResponse.json(application, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user || session.user.role !== "INSTITUTION") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }

  const body = await req.json()
  const { applicationId, status } = body

  const application = await prisma.application.findUnique({
    where: { id: applicationId },
    include: {
      vacancy: { include: { institution: true } },
      student: { include: { user: true } },
    },
  })

  if (!application || application.vacancy.institution.userId !== session.user.id) {
    return NextResponse.json({ message: "Not found or unauthorized" }, { status: 404 })
  }

  const updated = await prisma.application.update({
    where: { id: applicationId },
    data: { status },
  })

  // Notify student
  const statusMessages: Record<string, string> = {
    ACCEPTED: "Congratulations! Your application has been accepted.",
    REJECTED: "Your application was not successful this time.",
    SHORTLISTED: "You have been shortlisted for an interview.",
    INTERVIEW: "You have been invited for an interview.",
  }

  await prisma.notification.create({
    data: {
      userId: application.student.userId,
      title: `Application ${status.toLowerCase()}`,
      message: statusMessages[status] || `Your application status has been updated to ${status}`,
      type: "STATUS_UPDATE",
    },
  })

  return NextResponse.json(updated)
}