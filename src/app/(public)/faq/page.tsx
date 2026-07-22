import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

const faqs = [
  { q: "How do I register as a student?", a: "Click 'Register as Student' on the homepage and fill out the form. You'll need to verify your email." },
  { q: "Can schools post multiple vacancies?", a: "Yes, verified institutions can create unlimited vacancies." },
  { q: "Is there a fee for students?", a: "Currently the platform is free for students. Premium features may be added later." },
  { q: "How long does verification take?", a: "Institutions are verified within 24 hours by our admin team." },
  { q: "What documents do I need to upload?", a: "CV, cover letter, academic transcript, and recommendation letter are typical." },
  { q: "Can I apply to more than one placement?", a: "Yes, you can apply to multiple vacancies simultaneously." },
]

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="font-headline text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <details key={i} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm group">
              <summary className="font-headline text-xl font-semibold cursor-pointer list-none flex justify-between items-center">
                {faq.q}
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="text-muted-foreground mt-4">{faq.a}</p>
            </details>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}