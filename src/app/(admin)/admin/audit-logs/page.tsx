import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export default async function AuditLogsPage() {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") return null

  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: { select: { name: true } } },
  })

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Audit Logs</h1>
      <div className="bg-surface-container-lowest rounded-xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-container-low text-muted-foreground">
            <tr>
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Action</th>
              <th className="px-6 py-3">Details</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="px-6 py-3">{log.user?.name || "System"}</td>
                <td className="px-6 py-3">{log.action}</td>
                <td className="px-6 py-3 max-w-xs truncate">{log.details || "-"}</td>
                <td className="px-6 py-3">{new Date(log.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}