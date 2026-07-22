import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NotificationList } from "@/components/notifications/notification-list"

export default async function NotificationsPage() {
  const session = await auth()
  const notifications = await prisma.notification.findMany({
    where: { userId: session?.user.id },
    orderBy: { createdAt: "desc" },
  })
  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Notifications</h1>
      <NotificationList notifications={notifications} />
    </div>
  )
}