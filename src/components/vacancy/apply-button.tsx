"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export function ApplyButton({ vacancyId, alreadyApplied }: { vacancyId: string; alreadyApplied: boolean }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleApply() {
    setLoading(true)
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vacancyId }),
      })
      if (!res.ok) {
        const data = await res.json()
        toast.error(data.message || "Failed to apply")
        return
      }
      toast.success("Application submitted!")
      router.refresh()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button onClick={handleApply} disabled={alreadyApplied || loading} size="lg">
      {alreadyApplied ? "Already Applied" : loading ? "Applying..." : "Apply Now"}
    </Button>
  )
}