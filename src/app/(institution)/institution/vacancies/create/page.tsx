import { VacancyForm } from "@/components/forms/vacancy-form"

export default function CreateVacancyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="font-headline text-2xl font-semibold mb-6">Post New Vacancy</h1>
      <VacancyForm />
    </div>
  )
}