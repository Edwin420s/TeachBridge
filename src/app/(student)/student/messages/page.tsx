import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { MessageList } from "@/components/messages/message-list"

export default async function StudentMessagesPage() {
  const session = await auth()
  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { senderId: session?.user.id },
        { receiverId: session?.user.id },
      ],
    },
    include: { sender: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  })
  const users = await prisma.user.findMany({
    where: { id: { not: session?.user.id } },
    select: { id: true, name: true, role: true },
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Messages</h1>
      <MessageList messages={messages} currentUserId={session?.user.id!} users={users} />
    </div>
  )
}