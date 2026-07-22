"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function AdminVacancyTable({ vacancies }: { vacancies: any[] }) {
  const [items, setItems] = useState(vacancies)

  async function handleStatusChange(id: string, status: string) {
    try {
      const res = await fetch(`/api/admin/vacancies/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error()
      setItems((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)))
      toast.success(`Vacancy ${status.toLowerCase()}`)
    } catch {
      toast.error("Failed to update")
    }
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-surface-container-low text-muted-foreground">
          <tr>
            <th className="px-6 py-3">Title</th>
            <th className="px-6 py-3">Institution</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {items.map((vac) => (
            <tr key={vac.id}>
              <td className="px-6 py-4">{vac.title}</td>
              <td className="px-6 py-4">{vac.institution.institutionName}</td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 rounded-full text-xs font-bold bg-secondary-container/30 text-on-secondary-container">
                  {vac.status}
                </span>
              </td>
              <td className="px-6 py-4 space-x-2">
                {vac.status === "PUBLISHED" && (
                  <Button variant="outline" size="sm" onClick={() => handleStatusChange(vac.id, "CLOSED")}>Close</Button>
                )}
                {vac.status === "CLOSED" && (
                  <Button variant="outline" size="sm" onClick={() => handleStatusChange(vac.id, "PUBLISHED")}>Reopen</Button>
                )}
                <Button variant="destructive" size="sm" onClick={() => handleStatusChange(vac.id, "DELETED")}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}