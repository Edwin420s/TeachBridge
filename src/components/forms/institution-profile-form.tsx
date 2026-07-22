"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/forms/file-upload"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const schema = z.object({
  institutionName: z.string().min(2),
  county: z.string().optional(),
  address: z.string().optional(),
  website: z.string().optional(),
  phone: z.string().optional(),
  industry: z.string().optional(),
  description: z.string().optional(),
})

export function InstitutionProfileForm({ institution }: { institution: any }) {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      institutionName: institution.institutionName || "",
      county: institution.county || "",
      address: institution.address || "",
      website: institution.website || "",
      phone: institution.phone || "",
      industry: institution.industry || "",
      description: institution.description || "",
    },
  })

  async function onSubmit(data: any) {
    try {
      const res = await fetch("/api/profile/institution", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      toast.success("Profile updated")
      router.refresh()
    } catch {
      toast.error("Failed to update")
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
      <div>
        <label className="block text-sm font-semibold mb-1">Institution Name</label>
        <Input {...form.register("institutionName")} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">County</label>
          <Input {...form.register("county")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Phone</label>
          <Input {...form.register("phone")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Website</label>
          <Input {...form.register("website")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Industry</label>
          <Input {...form.register("industry")} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Address</label>
        <Textarea {...form.register("address")} />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Description</label>
        <Textarea {...form.register("description")} />
      </div>

      <div className="border-t pt-6">
        <h3 className="font-headline text-xl font-semibold mb-4">Logo</h3>
        <FileUpload label="School Logo" accept=".jpg,.png,.svg" fieldName="logoUrl" currentUrl={institution.logoUrl} />
      </div>

      <Button type="submit" size="lg">Save Changes</Button>
    </form>
  )
}