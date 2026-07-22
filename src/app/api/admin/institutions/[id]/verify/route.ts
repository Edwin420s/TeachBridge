// src/app/api/admin/institutions/[id]/verify/route.ts
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
  }

  const body = await req.json()
  const { status } = body

  const institution = await prisma.institution.update({
    where: { id: params.id },
    data: { verificationStatus: status },
    include: { user: true },
  })

  // Notify institution
  await prisma.notification.create({
    data: {
      userId: institution.userId,
      title: "Verification Status Updated",
      message: `Your institution has been ${status.toLowerCase()}.`,
      type: "VERIFICATION",
    },
  })

  return NextResponse.json(institution)
}