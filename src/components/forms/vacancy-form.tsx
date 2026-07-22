"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { vacancySchema, type VacancyInput } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export function VacancyForm({ defaultValues }: { defaultValues?: Partial<VacancyInput> }) {
  const router = useRouter()
  const form = useForm<VacancyInput>({
    resolver: zodResolver(vacancySchema),
    defaultValues: defaultValues || {
      title: "",
      department: "",
      description: "",
      requirements: "",
      slots: 1,
      deadline: "",
      location: "",
      isPaid: false,
      category: "",
    },
  })

  async function onSubmit(data: VacancyInput) {
    try {
      const res = await fetch("/api/vacancies", {
        method: defaultValues ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        toast.error(err.message)
        return
      }
      toast.success(`Vacancy ${defaultValues ? "updated" : "created"}`)
      router.push("/institution/vacancies")
    } catch {
      toast.error("Something went wrong")
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
      <div>
        <label className="block text-sm font-semibold mb-1">Title</label>
        <Input {...form.register("title")} />
        {form.formState.errors.title && <p className="text-error text-xs mt-1">{form.formState.errors.title.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Department</label>
        <Input {...form.register("department")} />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Description</label>
        <Textarea {...form.register("description")} rows={5} />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Requirements (comma separated)</label>
        <Input {...form.register("requirements")} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Slots</label>
          <Input type="number" {...form.register("slots", { valueAsNumber: true })} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Deadline</label>
          <Input type="date" {...form.register("deadline")} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Location</label>
        <Input {...form.register("location")} />
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" {...form.register("isPaid")} id="isPaid" className="rounded" />
        <label htmlFor="isPaid" className="text-sm">Paid position</label>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Category</label>
        <Input {...form.register("category")} />
      </div>
      <Button type="submit" size="lg">{defaultValues ? "Update" : "Create"} Vacancy</Button>
    </form>
  )
}