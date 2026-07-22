"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatRelativeDate, getInitials } from "@/lib/utils"
import { toast } from "sonner"

interface InstitutionDashboardProps {
  institution: any
  applications: any[]
  stats: {
    postedVacancies: number
    totalApplicants: number
    shortlisted: number
    accepted: number
  }
}

export function InstitutionDashboardContent({
  institution,
  applications,
  stats,
}: InstitutionDashboardProps) {
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  async function handleAction(applicationId: string, status: string) {
    setActionLoading(applicationId)
    try {
      const res = await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, status }),
      })
      if (!res.ok) throw new Error()
      toast.success(`Application ${status.toLowerCase()}!`)
    } catch {
      toast.error("Failed to update application")
    } finally {
      setActionLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center">
        <div>
          <h2 className="font-headline text-2xl font-semibold">Dashboard Overview</h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-muted-foreground hover:bg-surface-container-high rounded-full relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{institution.institutionName}</p>
              <p className="text-[12px] text-muted-foreground">Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-primary-fixed-dim bg-primary flex items-center justify-center text-white font-bold text-sm">
              {getInitials(institution.institutionName)}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="relative overflow-hidden group">
            <CardContent className="p-6 relative z-10">
              <div className="w-12 h-12 bg-primary-fixed flex items-center justify-center rounded-lg text-primary mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">campaign</span>
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-1">Posted Vacancies</p>
              <h3 className="font-headline text-3xl font-bold">{stats.postedVacancies}</h3>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-[120px] pointer-events-none">
              <span className="material-symbols-outlined">campaign</span>
            </div>
          </Card>

          <Card className="relative overflow-hidden group">
            <CardContent className="p-6 relative z-10">
              <div className="w-12 h-12 bg-secondary-fixed flex items-center justify-center rounded-lg text-secondary mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">groups</span>
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-1">Total Applicants</p>
              <h3 className="font-headline text-3xl font-bold">{stats.totalApplicants}</h3>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group">
            <CardContent className="p-6 relative z-10">
              <div className="w-12 h-12 bg-tertiary-fixed flex items-center justify-center rounded-lg text-tertiary mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-1">Shortlisted</p>
              <h3 className="font-headline text-3xl font-bold">{stats.shortlisted}</h3>
            </CardContent>
          </Card>
        </section>

        {/* Applications Table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-headline text-xl font-semibold">Recent Applications</h3>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Search students..."
                className="bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary w-64"
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-muted-foreground border-b border-outline-variant/30">
                  <tr>
                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Student Name</th>
                    <th className="px-6 py-4 text-xs uppercase tracking-wider">University</th>
                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Course</th>
                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Applied</th>
                    <th className="px-6 py-4 text-xs uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {applications.map((app) => (
                    <tr key={app.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-primary text-sm">
                            {getInitials(app.student.user.name)}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{app.student.user.name}</p>
                            <p className="text-xs text-muted-foreground">{app.student.user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {app.student.university || "N/A"}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                          {app.student.course || app.vacancy.title}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {formatRelativeDate(app.appliedAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="View CV">
                            <span className="material-symbols-outlined">visibility</span>
                          </button>
                          <button
                            className="p-2 text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                            title="Accept"
                            onClick={() => handleAction(app.id, "ACCEPTED")}
                            disabled={actionLoading === app.id}
                          >
                            <span className="material-symbols-outlined">check_circle</span>
                          </button>
                          <button
                            className="p-2 text-error hover:bg-error-container/20 rounded-lg transition-colors"
                            title="Reject"
                            onClick={() => handleAction(app.id, "REJECTED")}
                            disabled={actionLoading === app.id}
                          >
                            <span className="material-symbols-outlined">cancel</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {applications.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                        No applications yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}