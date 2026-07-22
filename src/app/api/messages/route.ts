import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session?.user) return NextResponse.json([], { status: 401 })
  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { senderId: session.user.id },
        { receiverId: session.user.id },
      ],
    },
    include: { sender: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(messages)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const { receiverId, subject, content } = await req.json()
  const message = await prisma.message.create({
    data: {
      senderId: session.user.id,
      receiverId,
      subject,
      content,
    },
  })
  return NextResponse.json(message, { status: 201 })
}