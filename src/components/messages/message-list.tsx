"use client"

import { useState } from "react"
import { formatRelativeDate } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function MessageList({
  messages,
  currentUserId,
  users,
}: {
  messages: any[]
  currentUserId: string
  users: any[]
}) {
  const [newMsg, setNewMsg] = useState("")
  const [receiverId, setReceiverId] = useState(users[0]?.id || "")
  const [loading, setLoading] = useState(false)

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!newMsg.trim()) return
    setLoading(true)
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiverId, content: newMsg }),
      })
      if (res.ok) {
        setNewMsg("")
        toast.success("Message sent")
        // Refresh page in real app; for demo just clear input
      } else {
        toast.error("Failed to send")
      }
    } catch {
      toast.error("Error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1 space-y-3">
        <h3 className="font-semibold text-sm mb-2">Conversations</h3>
        {users.map((u) => (
          <div
            key={u.id}
            onClick={() => setReceiverId(u.id)}
            className={`p-3 rounded-lg cursor-pointer ${receiverId === u.id ? "bg-primary/10 text-primary" : "bg-surface-container-low hover:bg-surface-container-high"}`}
          >
            <p className="font-semibold text-sm">{u.name}</p>
            <p className="text-xs text-muted-foreground">{u.role}</p>
          </div>
        ))}
      </div>
      <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-4 flex flex-col h-[60vh]">
        <div className="flex-1 overflow-y-auto space-y-3 mb-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`p-3 rounded-lg max-w-[80%] ${msg.senderId === currentUserId ? "ml-auto bg-primary text-white" : "bg-surface-container-high"}`}>
              <p className="text-sm font-semibold">{msg.sender.name}</p>
              <p className="text-sm">{msg.content}</p>
              <p className="text-xs opacity-70 mt-1">{formatRelativeDate(msg.createdAt)}</p>
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage} className="flex gap-2">
          <input
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-2 rounded-lg border border-outline-variant bg-background"
          />
          <Button type="submit" disabled={loading}>Send</Button>
        </form>
      </div>
    </div>
  )
}