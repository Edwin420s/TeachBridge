import { z } from "zod"

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["STUDENT", "INSTITUTION"]),
  institutionName: z.string().optional(),
  university: z.string().optional(),
  course: z.string().optional(),
  phone: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export const vacancySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  department: z.string().optional(),
  description: z.string().min(20, "Description must be at least 20 characters"),
  requirements: z.string().min(5, "Requirements are required"),
  slots: z.coerce.number().min(1, "At least 1 slot required"),
  deadline: z.string().min(1, "Deadline is required"),
  location: z.string().optional(),
  isPaid: z.boolean().default(false),
  category: z.string().optional(),
})

export const applicationSchema = z.object({
  vacancyId: z.string(),
  coverLetter: z.string().optional(),
})

export const profileSchema = z.object({
  name: z.string().min(2),
  phone: z.string().optional(),
  university: z.string().optional(),
  registrationNumber: z.string().optional(),
  course: z.string().optional(),
  yearOfStudy: z.string().optional(),
  gender: z.string().optional(),
  county: z.string().optional(),
  bio: z.string().max(500).optional(),
  skills: z.string().optional(),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type VacancyInput = z.infer<typeof vacancySchema>
export type ApplicationInput = z.infer<typeof applicationSchema>
export type ProfileInput = z.infer<typeof profileSchema>