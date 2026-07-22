"use client"

import { useRouter } from "next/navigation"

export function VacancySearch() {
  const router = useRouter()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const params = new URLSearchParams()
    const search = formData.get("search") as string
    if (search) params.set("search", search)
    router.push(`/student/vacancies?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        name="search"
        type="text"
        placeholder="Search by title, department..."
        className="flex-1 p-3 rounded-lg border border-outline-variant bg-background"
      />
      <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90">
        Search
      </button>
    </form>
  )
}