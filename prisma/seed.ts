import { PrismaClient, UserRole } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  // Create admin
  const adminPassword = await bcrypt.hash("admin123", 12)
  const admin = await prisma.user.upsert({
    where: { email: "admin@teachbridge.app" },
    update: {},
    create: {
      name: "System Admin",
      email: "admin@teachbridge.app",
      password: adminPassword,
      role: UserRole.ADMIN,
      status: "ACTIVE",
    },
  })
  console.log("Admin created:", admin.email)

  // Create sample institution
  const instPassword = await bcrypt.hash("school123", 12)
  const instUser = await prisma.user.upsert({
    where: { email: "school@teachbridge.app" },
    update: {},
    create: {
      name: "St. Mary's Academy",
      email: "school@teachbridge.app",
      password: instPassword,
      role: UserRole.INSTITUTION,
      status: "ACTIVE",
    },
  })

  const institution = await prisma.institution.upsert({
    where: { userId: instUser.id },
    update: {},
    create: {
      userId: instUser.id,
      institutionName: "St. Mary's Academy",
      county: "Nairobi",
      address: "123 School Lane, Nairobi",
      phone: "+254 700 111 222",
      verificationStatus: "VERIFIED",
    },
  })
  console.log("Institution created:", institution.institutionName)

  // Create sample student
  const studentPassword = await bcrypt.hash("student123", 12)
  const studentUser = await prisma.user.upsert({
    where: { email: "student@teachbridge.app" },
    update: {},
    create: {
      name: "Alice Mwangi",
      email: "student@teachbridge.app",
      password: studentPassword,
      role: UserRole.STUDENT,
      status: "ACTIVE",
    },
  })

  const student = await prisma.student.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      userId: studentUser.id,
      university: "University of Nairobi",
      course: "B.Ed Science",
      yearOfStudy: "3rd Year",
      phone: "+254 700 333 444",
      county: "Nairobi",
      skills: ["Classroom Management", "Lesson Planning", "ICT in Education"],
    },
  })
  console.log("Student created:", studentUser.name)

  // Create sample vacancies
  const vacancies = [
    {
      institutionId: institution.id,
      title: "Mathematics Teaching Practice",
      department: "Mathematics",
      description: "Seeking a dedicated student teacher for mathematics classes (Form 1-2). You will work alongside experienced teachers and gain hands-on classroom experience.",
      requirements: ["B.Ed Mathematics or related", "Good communication skills", "Passion for teaching"],
      slots: 3,
      deadline: new Date("2025-03-01"),
      location: "Nairobi, Kenya",
      isPaid: false,
      category: "Secondary Education",
      status: "PUBLISHED" as const,
    },
    {
      institutionId: institution.id,
      title: "English Literature Intern",
      department: "English",
      description: "Join our English department as a teaching practice intern. Assist in literature and language classes for senior students.",
      requirements: ["B.Ed English/Literature", "Strong written English", "Creative teaching approach"],
      slots: 2,
      deadline: new Date("2025-02-15"),
      location: "Nairobi, Kenya",
      isPaid: true,
      category: "Secondary Education",
      status: "PUBLISHED" as const,
    },
  ]

  for (const vacancy of vacancies) {
    await prisma.vacancy.create({ data: vacancy })
  }
  console.log("Vacancies created:", vacancies.length)

  console.log("Seeding complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })