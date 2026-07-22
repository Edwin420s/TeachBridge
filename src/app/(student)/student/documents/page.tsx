import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function DocumentsPage() {
  const session = await auth()
  const student = await prisma.student.findUnique({ where: { userId: session?.user.id } })

  const docs = [
    { label: "CV", url: student?.cvUrl },
    { label: "Cover Letter", url: student?.coverLetterUrl },
    { label: "Transcript", url: student?.transcriptUrl },
    { label: "Recommendation Letter", url: student?.recommendationUrl },
    { label: "National ID", url: student?.nationalIdUrl },
    { label: "Passport Photo", url: student?.photoUrl },
  ]

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">My Documents</h1>
      <div className="grid gap-4">
        {docs.map((doc) => (
          <div key={doc.label} className="flex items-center justify-between bg-surface-container-lowest p-4 rounded-lg shadow-sm">
            <span className="font-medium">{doc.label}</span>
            {doc.url ? (
              <a href={doc.url} target="_blank" className="text-primary font-semibold text-sm hover:underline">View</a>
            ) : (
              <span className="text-sm text-muted-foreground">Not uploaded</span>
            )}
          </div>
        ))}
      </div>
      <Link href="/student/profile" className="inline-block mt-6 text-primary font-semibold hover:underline">
        Update documents →
      </Link>
    </div>
  )
}