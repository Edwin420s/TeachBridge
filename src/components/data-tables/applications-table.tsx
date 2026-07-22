import { Badge } from "@/components/ui/badge"

export function ApplicationsTable({ applications }: { applications: any[] }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-surface-container-low text-muted-foreground text-sm">
          <tr>
            <th className="px-6 py-3">Institution</th>
            <th className="px-6 py-3">Vacancy</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Applied</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {applications.map((app) => (
            <tr key={app.id}>
              <td className="px-6 py-4">{app.vacancy.institution.institutionName}</td>
              <td className="px-6 py-4">{app.vacancy.title}</td>
              <td className="px-6 py-4">
                <Badge variant={app.status === "ACCEPTED" ? "success" : app.status === "REJECTED" ? "destructive" : "secondary"}>
                  {app.status}
                </Badge>
              </td>
              <td className="px-6 py-4 text-sm text-muted-foreground">{new Date(app.appliedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}