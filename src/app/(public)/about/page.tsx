import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="font-headline text-4xl font-bold mb-6">About TeachBridge</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          TeachBridge is a dedicated platform that bridges the gap between student teachers
          and schools for teaching practice placements. Our mission is to simplify the
          attachment process and ensure every teacher trainee finds a meaningful practicum
          experience.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <span className="material-symbols-outlined text-4xl text-primary mb-4">visibility</span>
            <h3 className="font-headline text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-muted-foreground">To become the leading digital placement ecosystem for future educators in East Africa.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <span className="material-symbols-outlined text-4xl text-secondary mb-4">flag</span>
            <h3 className="font-headline text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-muted-foreground">Connect, verify, and streamline the attachment lifecycle for students and schools.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
            <span className="material-symbols-outlined text-4xl text-primary mb-4">bolt</span>
            <h3 className="font-headline text-xl font-semibold mb-2">Core Objectives</h3>
            <p className="text-muted-foreground">Increase placement rates, reduce administrative overhead, and improve transparency.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}