import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function VacancyCard({ vacancy }: { vacancy: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5 flex items-center gap-5">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
          <span className="material-symbols-outlined">school</span>
        </div>
        <div className="flex-1">
          <h3 className="font-bold">{vacancy.title}</h3>
          <p className="text-sm text-muted-foreground">{vacancy.institution.institutionName}</p>
          <div className="flex gap-3 text-sm mt-1">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> {vacancy.location}</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">calendar_today</span> {new Date(vacancy.deadline).toLocaleDateString()}</span>
          </div>
        </div>
        <Button asChild>
          <Link href={`/student/vacancies/${vacancy.id}`}>View</Link>
        </Button>
      </CardContent>
    </Card>
  )
}