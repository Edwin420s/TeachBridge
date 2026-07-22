import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ForSchoolsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-20">
        <h1 className="font-headline text-4xl font-bold mb-6">For Schools & Institutions</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Find qualified student teachers, manage applications, and mentor future educators.
        </p>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-2">Post Vacancies</h3>
            <p className="text-muted-foreground">Create detailed placement listings in minutes.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-2">Review Applicants</h3>
            <p className="text-muted-foreground">Access CVs, cover letters, and transcripts in one place.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-2">Seamless Communication</h3>
            <p className="text-muted-foreground">Message accepted students directly through the platform.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-2">Verification & Trust</h3>
            <p className="text-muted-foreground">All institutions are verified to maintain quality.</p>
          </div>
        </div>
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/auth/register?role=INSTITUTION">Register Your School</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  )
}