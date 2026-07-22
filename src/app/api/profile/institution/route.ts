import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const schema = z.object({
  institutionName: z.string().min(2),
  county: z.string().optional(),
  address: z.string().optional(),
  website: z.string().optional(),
  phone: z.string().optional(),
  industry: z.string().optional(),
  description: z.string().optional(),
})

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user || session.user.role !== "INSTITUTION") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }
  const body = await req.json()
  const validated = schema.safeParse(body)
  if (!validated.success) return NextResponse.json({ errors: validated.error.flatten() }, { status: 400 })

  const updated = await prisma.institution.update({
    where: { userId: session.user.id },
    data: validated.data,
  })
  return NextResponse.json(updated)
}