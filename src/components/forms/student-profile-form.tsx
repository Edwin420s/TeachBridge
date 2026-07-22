"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { FileUpload } from "@/components/forms/file-upload"

const profileSchema = z.object({
  name: z.string().min(2),
  registrationNumber: z.string().optional(),
  university: z.string().optional(),
  course: z.string().optional(),
  yearOfStudy: z.string().optional(),
  phone: z.string().optional(),
  gender: z.string().optional(),
  county: z.string().optional(),
  bio: z.string().max(500).optional(),
  skills: z.string().optional(), // comma separated
})

type ProfileFormData = z.infer<typeof profileSchema>

export function StudentProfileForm({ student }: { student: any }) {
  const router = useRouter()
  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: student.user?.name || "",
      registrationNumber: student.registrationNumber || "",
      university: student.university || "",
      course: student.course || "",
      yearOfStudy: student.yearOfStudy || "",
      phone: student.phone || "",
      gender: student.gender || "",
      county: student.county || "",
      bio: student.bio || "",
      skills: student.skills?.join(", ") || "",
    },
  })

  async function onSubmit(data: ProfileFormData) {
    try {
      const res = await fetch("/api/profile/student", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      toast.success("Profile updated")
      router.refresh()
    } catch {
      toast.error("Failed to update profile")
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Full Name</label>
          <Input {...form.register("name")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Registration Number</label>
          <Input {...form.register("registrationNumber")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">University</label>
          <Input {...form.register("university")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Course</label>
          <Input {...form.register("course")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Year of Study</label>
          <Input {...form.register("yearOfStudy")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Phone</label>
          <Input {...form.register("phone")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Gender</label>
          <Input {...form.register("gender")} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">County</label>
          <Input {...form.register("county")} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Skills (comma separated)</label>
        <Input {...form.register("skills")} />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Bio</label>
        <Textarea {...form.register("bio")} rows={4} />
      </div>

      {/* File uploads */}
      <div className="space-y-6 border-t border-outline-variant/30 pt-6">
        <h3 className="font-headline text-xl font-semibold">Documents</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <FileUpload label="CV" accept=".pdf,.doc,.docx" fieldName="cvUrl" currentUrl={student.cvUrl} />
          <FileUpload label="Cover Letter" accept=".pdf,.doc,.docx" fieldName="coverLetterUrl" currentUrl={student.coverLetterUrl} />
          <FileUpload label="Transcript" accept=".pdf" fieldName="transcriptUrl" currentUrl={student.transcriptUrl} />
          <FileUpload label="Recommendation Letter" accept=".pdf" fieldName="recommendationUrl" currentUrl={student.recommendationUrl} />
          <FileUpload label="National ID" accept=".jpg,.png,.pdf" fieldName="nationalIdUrl" currentUrl={student.nationalIdUrl} />
          <FileUpload label="Passport Photo" accept=".jpg,.png" fieldName="photoUrl" currentUrl={student.photoUrl} />
        </div>
      </div>

      <Button type="submit" size="lg">Save Changes</Button>
    </form>
  )
}