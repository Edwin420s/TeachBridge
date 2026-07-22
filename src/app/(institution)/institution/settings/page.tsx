import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { InstitutionProfileForm } from "@/components/forms/institution-profile-form"

export default async function InstitutionSettingsPage() {
  const session = await auth()
  const institution = await prisma.institution.findUnique({
    where: { userId: session?.user.id },
    include: { user: { select: { name: true, email: true } } },
  })
  if (!institution) return <div>Not found</div>
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">School Profile</h1>
      <InstitutionProfileForm institution={institution} />
    </div>
  )
}