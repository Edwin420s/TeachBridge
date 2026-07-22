"use client"

import { useState } from "react"
import { formatRelativeDate } from "@/lib/utils"
import { toast } from "sonner"

export function NotificationList({ notifications }: { notifications: any[] }) {
  const [items, setItems] = useState(notifications)

  async function markAsRead(id: string) {
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      })
      setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
    } catch {
      toast.error("Failed to mark as read")
    }
  }

  return (
    <div className="space-y-3">
      {items.map((notif) => (
        <div key={notif.id} className={`p-4 rounded-lg border ${notif.read ? "bg-surface-container-low" : "bg-surface-container-lowest border-primary/20"}`}>
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-sm">{notif.title}</h3>
            {!notif.read && (
              <button onClick={() => markAsRead(notif.id)} className="text-xs text-primary hover:underline">
                Mark read
              </button>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
          <p className="text-xs text-muted-foreground mt-2">{formatRelativeDate(notif.createdAt)}</p>
        </div>
      ))}
    </div>
  )
}