"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"

interface AdminDashboardProps {
  stats: {
    totalStudents: number
    totalInstitutions: number
    totalVacancies: number
    totalApplications: number
    pendingVerifications: number
  }
  recentUsers: any[]
  pendingInstitutions: any[]
}

export function AdminDashboardContent({
  stats,
  recentUsers,
  pendingInstitutions,
}: AdminDashboardProps) {
  const [verifying, setVerifying] = useState<string | null>(null)

  async function handleVerify(institutionId: string) {
    setVerifying(institutionId)
    try {
      const res = await fetch(`/api/admin/institutions/${institutionId}/verify`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "VERIFIED" }),
      })
      if (!res.ok) throw new Error()
      toast.success("Institution verified successfully!")
    } catch {
      toast.error("Failed to verify institution")
    } finally {
      setVerifying(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center">
        <div>
          <h2 className="font-headline text-2xl font-semibold">Platform Overview</h2>
          <p className="text-muted-foreground text-sm">Manage and monitor all platform activity</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search data..."
            className="bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary w-64 transition-all"
          />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="md:col-span-2 relative overflow-hidden">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground font-semibold">Total Placements</p>
              <h3 className="font-headline text-3xl font-bold text-primary mt-2">{stats.totalApplications}</h3>
              <div className="mt-4 flex items-center gap-2 text-secondary text-sm font-semibold">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>Active applications</span>
              </div>
            </CardContent>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
          </Card>

          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground font-semibold">Active Institutions</p>
              <h3 className="font-headline text-3xl font-bold text-tertiary mt-2">{stats.totalInstitutions}</h3>
              <div className="mt-4 flex items-center gap-2 text-muted-foreground text-sm">
                <span className="material-symbols-outlined text-sm">home_work</span>
                <span>{stats.pendingVerifications} pending verification</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground font-semibold">Student Applications</p>
              <h3 className="font-headline text-3xl font-bold text-tertiary mt-2">{stats.totalStudents}</h3>
              <div className="mt-4 flex items-center gap-2 text-muted-foreground text-sm">
                <span className="material-symbols-outlined text-sm">person</span>
                <span>Registered students</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Users Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Recent Users</CardTitle>
                  <div className="flex gap-4">
                    <button className="text-sm font-semibold text-primary border-b-2 border-primary pb-4 -mb-4">Students</button>
                    <button className="text-sm font-semibold text-muted-foreground hover:text-primary transition-all pb-4">Institutions</button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <table className="w-full text-left">
                  <thead className="text-muted-foreground text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {recentUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-primary/5 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold text-xs">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-secondary-container/30 text-on-secondary-container">
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                            user.status === "ACTIVE"
                              ? "bg-secondary-container/30 text-on-secondary-container"
                              : "bg-error-container text-on-error-container"
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Verification Queue */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Verification Queue</CardTitle>
                    <p className="text-muted-foreground text-sm">Institutions awaiting approval</p>
                  </div>
                  {stats.pendingVerifications > 0 && (
                    <span className="px-3 py-1 bg-error-container text-on-error-container rounded-full text-xs font-bold">
                      {stats.pendingVerifications} URGENT
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingInstitutions.map((inst) => (
                  <div key={inst.id} className="p-4 border border-outline-variant/30 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">account_balance</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">{inst.institutionName}</p>
                      <p className="text-xs text-muted-foreground">{inst.user.email}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleVerify(inst.id)}
                      disabled={verifying === inst.id}
                    >
                      {verifying === inst.id ? "..." : "Verify"}
                    </Button>
                  </div>
                ))}
                {pendingInstitutions.length === 0 && (
                  <p className="text-center text-muted-foreground text-sm py-4">No pending verifications</p>
                )}
              </CardContent>
            </Card>

            {/* Broadcast */}
            <Card className="bg-primary-container text-on-primary-container relative overflow-hidden">
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined">campaign</span>
                  <h4 className="font-headline text-lg font-semibold text-white">Broadcast</h4>
                </div>
                <p className="text-sm text-primary-fixed mb-4">Send a system-wide announcement.</p>
                <textarea
                  className="w-full bg-white/10 border-white/20 rounded-xl text-sm placeholder:text-primary-fixed focus:ring-secondary-container text-white p-3"
                  placeholder="Type announcement here..."
                  rows={3}
                />
                <Button className="w-full mt-2 bg-secondary-container text-on-secondary-container hover:brightness-110">
                  <span className="material-symbols-outlined text-sm mr-1">send</span>
                  Send
                </Button>
              </CardContent>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}