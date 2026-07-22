import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { StudentProfileForm } from "@/components/forms/student-profile-form"

export default async function StudentProfilePage() {
  const session = await auth()
  const student = await prisma.student.findUnique({
    where: { userId: session?.user.id },
  })
  if (!student) return <div>Student not found</div>

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Edit Profile</h1>
      <StudentProfileForm student={student} />
    </div>
  )
}