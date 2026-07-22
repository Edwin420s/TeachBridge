"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema, type RegisterInput } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") || "STUDENT"
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: defaultRole as "STUDENT" | "INSTITUTION" },
  })

  const selectedRole = watch("role")

  async function onSubmit(data: RegisterInput) {
    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const error = await res.json()
        toast.error(error.message || "Registration failed")
        return
      }

      toast.success("Account created successfully! Please sign in.")
      router.push("/auth/login")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container-low px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-3xl filled">school</span>
            <span className="font-headline text-2xl font-bold text-secondary">TeachBridge</span>
          </Link>
          <h1 className="font-headline text-3xl font-bold">Create Account</h1>
          <p className="text-muted-foreground mt-2">Join TeachBridge and start your journey</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/20">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">I am a</label>
              <Select
                defaultValue={defaultRole}
                onValueChange={(value) => setValue("role", value as "STUDENT" | "INSTITUTION")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STUDENT">Student Teacher</SelectItem>
                  <SelectItem value="INSTITUTION">School / Institution</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <Input placeholder="John Doe" {...register("name")} className={errors.name ? "border-error" : ""} />
              {errors.name && <p className="text-error text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Email</label>
              <Input type="email" placeholder="you@example.com" {...register("email")} className={errors.email ? "border-error" : ""} />
              {errors.email && <p className="text-error text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Password</label>
              <Input type="password" placeholder="Min. 8 characters" {...register("password")} className={errors.password ? "border-error" : ""} />
              {errors.password && <p className="text-error text-xs mt-1">{errors.password.message}</p>}
            </div>

            {selectedRole === "INSTITUTION" && (
              <div>
                <label className="block text-sm font-semibold mb-1">Institution Name</label>
                <Input placeholder="e.g., St. Mary's Academy" {...register("institutionName")} />
              </div>
            )}

            {selectedRole === "STUDENT" && (
              <>
                <div>
                  <label className="block text-sm font-semibold mb-1">University</label>
                  <Input placeholder="e.g., University of Nairobi" {...register("university")} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Course</label>
                  <Input placeholder="e.g., B.Ed Science" {...register("course")} />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1">Phone (optional)</label>
              <Input placeholder="+254 700 000 000" {...register("phone")} />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}