import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const profileSchema = z.object({
  name: z.string().min(2),
  registrationNumber: z.string().optional(),
  university: z.string().optional(),
  course: z.string().optional(),
  yearOfStudy: z.string().optional(),
  phone: z.string().optional(),
  gender: z.string().optional(),
  county: z.string().optional(),
  bio: z.string().optional(),
  skills: z.string().optional(),
})

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user || session.user.role !== "STUDENT") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }

  const body = await req.json()
  const validated = profileSchema.safeParse(body)
  if (!validated.success) {
    return NextResponse.json({ errors: validated.error.flatten() }, { status: 400 })
  }

  const { name, skills, ...rest } = validated.data
  const skillsArray = skills ? skills.split(",").map(s => s.trim()).filter(Boolean) : []

  // Update user name
  await prisma.user.update({
    where: { id: session.user.id },
    data: { name },
  })

  // Update student profile
  const student = await prisma.student.update({
    where: { userId: session.user.id },
    data: {
      ...rest,
      skills: skillsArray,
    },
  })

  return NextResponse.json(student)
}