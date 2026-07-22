"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatRelativeDate } from "@/lib/utils"
import { useState } from "react"
import { toast } from "sonner"

interface StudentDashboardProps {
  student: any
  vacancies: any[]
  notifications: any[]
  stats: {
    submitted: number
    accepted: number
    pending: number
    profileComplete: boolean
  }
  userName: string
}

export function StudentDashboardContent({
  student,
  vacancies,
  notifications,
  stats,
  userName,
}: StudentDashboardProps) {
  const [isApplying, setIsApplying] = useState<string | null>(null)

  async function handleApply(vacancyId: string) {
    setIsApplying(vacancyId)
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vacancyId }),
      })
      if (!res.ok) {
        const error = await res.json()
        toast.error(error.message || "Failed to apply")
        return
      }
      toast.success("Application submitted successfully!")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setIsApplying(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center">
        <div>
          <h2 className="font-headline text-2xl font-semibold">Good Morning, {userName.split(" ")[0]}</h2>
          <p className="text-muted-foreground text-sm">Here is what&apos;s happening with your placements today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-high transition-colors text-muted-foreground relative">
            <span className="material-symbols-outlined">notifications</span>
            {notifications.filter((n) => !n.read).length > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
            )}
          </button>
          <div className="h-10 w-10 rounded-full border-2 border-primary-fixed overflow-hidden">
            <div className="w-full h-full bg-primary flex items-center justify-center text-white font-bold">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Profile Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 glass-card p-6 rounded-xl flex items-center gap-6 shadow-sm">
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-surface-container-highest"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="text-secondary"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray={`${stats.profileComplete ? 85 : 40}, 100`}
                  strokeLinecap="round"
                  strokeWidth="3"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-secondary">
                {stats.profileComplete ? "85%" : "40%"}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-headline text-xl font-semibold mb-1">Complete Profile</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {stats.profileComplete
                  ? "You're almost there! Add your teaching certification."
                  : "Complete your profile to unlock more school vacancies."}
              </p>
              <Link href="/student/profile" className="text-primary font-semibold text-sm flex items-center gap-1 hover:underline">
                Finish setup <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="bg-primary text-primary-foreground p-6 rounded-xl shadow-md flex flex-col justify-between overflow-hidden relative">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary-foreground/30 text-4xl mb-4">verified_user</span>
              <h3 className="font-headline text-lg">Applications</h3>
              <p className="text-primary-foreground/80 text-sm">{stats.submitted} total submitted</p>
            </div>
            <div className="relative z-10 mt-4">
              <div className="font-bold text-2xl">{stats.accepted} Accepted</div>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary-foreground/10 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-primary-fixed p-3 rounded-lg text-primary">
                  <span className="material-symbols-outlined">send</span>
                </div>
                <span className="text-muted-foreground text-sm font-semibold">Submitted</span>
              </div>
              <div className="text-3xl font-bold">{stats.submitted}</div>
              <p className="text-xs text-muted-foreground mt-2">All applications</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-secondary-fixed p-3 rounded-lg text-secondary">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <span className="text-muted-foreground text-sm font-semibold">Accepted</span>
              </div>
              <div className="text-3xl font-bold text-secondary">{stats.accepted}</div>
              <p className="text-xs text-secondary mt-2">Confirmed placements</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-tertiary-fixed p-3 rounded-lg text-tertiary">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <span className="text-muted-foreground text-sm font-semibold">Pending</span>
              </div>
              <div className="text-3xl font-bold">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-2">Awaiting response</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vacancies */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-headline text-xl font-semibold">Recommended Vacancies</h3>
              <Link href="/student/vacancies" className="text-primary font-semibold text-sm hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {vacancies.map((vacancy) => (
                <Card key={vacancy.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex flex-col md:flex-row gap-5 items-start md:items-center">
                      <div className="w-16 h-16 rounded-lg bg-surface-container-high overflow-hidden shrink-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl text-primary">school</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-secondary-container/50 text-on-secondary-container text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">New</span>
                          <h4 className="font-bold">{vacancy.institution.institutionName}</h4>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">location_on</span>
                            {vacancy.location || "Nairobi, Kenya"}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">book</span>
                            {vacancy.department || vacancy.title}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 w-full md:w-auto">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/student/vacancies/${vacancy.id}`}>Details</Link>
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleApply(vacancy.id)}
                          disabled={isApplying === vacancy.id}
                        >
                          {isApplying === vacancy.id ? "Applying..." : "Apply"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-semibold">Recent Activity</h3>
            <Card>
              <CardContent className="p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-full -mr-16 -mt-16" />
                <div className="space-y-6 relative z-10">
                  {notifications.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-8">No notifications yet</p>
                  ) : (
                    notifications.slice(0, 5).map((notification, index) => (
                      <div key={notification.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            notification.read ? "bg-surface-container-highest" : "bg-secondary-container"
                          }`}>
                            <span className="material-symbols-outlined text-lg">
                              {notification.read ? "drafts" : "mail"}
                            </span>
                          </div>
                          {index < notifications.length - 1 && (
                            <div className="w-0.5 h-full bg-outline-variant/30 my-1" />
                          )}
                        </div>
                        <div className="pb-2">
                          <p className="font-bold text-sm">{notification.title}</p>
                          <p className="text-xs text-muted-foreground">{notification.message}</p>
                          <p className="text-[10px] font-semibold text-muted-foreground mt-1">
                            {formatRelativeDate(notification.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}