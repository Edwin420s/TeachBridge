import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get("file") as File
  const field = formData.get("field") as string

  if (!file || !field) {
    return NextResponse.json({ message: "Missing file or field" }, { status: 400 })
  }

  try {
    const url = await uploadToCloudinary(file, `teachbridge/${session.user.id}`)

    // Update the corresponding field in the student/institution table based on role
    if (session.user.role === "STUDENT") {
      await prisma.student.update({
        where: { userId: session.user.id },
        data: { [field]: url },
      })
    } else if (session.user.role === "INSTITUTION") {
      await prisma.institution.update({
        where: { userId: session.user.id },
        data: { [field === "logoUrl" ? "logoUrl" : "logoUrl"]: url }, // only logo for now
      })
    }

    return NextResponse.json({ url })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ message: "Upload failed" }, { status: 500 })
  }
}