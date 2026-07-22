import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const { currentPassword, newPassword } = await req.json()
  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user || !user.password) return NextResponse.json({ message: "Invalid account" }, { status: 400 })

  const isMatch = await bcrypt.compare(currentPassword, user.password)
  if (!isMatch) return NextResponse.json({ message: "Current password is incorrect" }, { status: 400 })

  const hashed = await bcrypt.hash(newPassword, 12)
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashed },
  })
  return NextResponse.json({ success: true })
}