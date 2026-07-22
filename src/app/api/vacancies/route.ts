import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { vacancySchema } from "@/lib/validations"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const county = searchParams.get("county")
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const page = parseInt(searchParams.get("page") || "1")
  const limit = parseInt(searchParams.get("limit") || "10")

  const where: any = { status: "PUBLISHED" }

  if (county) where.institution = { ...where.institution, county }
  if (category) where.category = category
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { department: { contains: search, mode: "insensitive" } },
    ]
  }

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

  return NextResponse.json({
    vacancies,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user || session.user.role !== "INSTITUTION") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }

  const institution = await prisma.institution.findUnique({
    where: { userId: session.user.id },
  })

  if (!institution || institution.verificationStatus !== "VERIFIED") {
    return NextResponse.json({ message: "Institution not verified" }, { status: 403 })
  }

  const body = await req.json()
  const validated = vacancySchema.safeParse(body)

  if (!validated.success) {
    return NextResponse.json(
      { message: "Invalid input", errors: validated.error.flatten() },
      { status: 400 }
    )
  }

  const vacancy = await prisma.vacancy.create({
    data: {
      ...validated.data,
      institutionId: institution.id,
      requirements: validated.data.requirements.split(",").map((r) => r.trim()),
      deadline: new Date(validated.data.deadline),
    },
  })

  return NextResponse.json(vacancy, { status: 201 })
}