// src/components/landing/cta-section.tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-surface-container-highest rounded-[40px] p-12 md:p-20 relative overflow-hidden border border-outline-variant/30">
          <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <h2 className="font-headline text-4xl font-bold mb-6 leading-tight">
                Ready to start your next teaching chapter?
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                Join our growing community and help us shape the future of education together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/auth/register">Get Started Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop"
                alt="Modern classroom with student teachers"
                className="w-full h-80 object-cover rounded-3xl shadow-xl"
              />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        </div>
      </div>
    </section>
  )
}