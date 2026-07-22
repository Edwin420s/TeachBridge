import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ForStudentsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-20">
        <h1 className="font-headline text-4xl font-bold mb-6">For Student Teachers</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Find your next teaching practice placement with ease. Here's how TeachBridge works for you.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">person_add</span>
            <h3 className="font-headline text-xl font-semibold mb-2">1. Create Profile</h3>
            <p className="text-muted-foreground">Sign up and complete your academic and personal details.</p>
          </div>
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-secondary mb-4">search</span>
            <h3 className="font-headline text-xl font-semibold mb-2">2. Browse Vacancies</h3>
            <p className="text-muted-foreground">Filter by location, subject, or school to find the perfect match.</p>
          </div>
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">description</span>
            <h3 className="font-headline text-xl font-semibold mb-2">3. Apply & Track</h3>
            <p className="text-muted-foreground">Submit applications and monitor your status in real time.</p>
          </div>
        </div>
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/auth/register?role=STUDENT">Register Now</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  )
}