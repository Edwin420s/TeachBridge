import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-20">
        <h1 className="font-headline text-4xl font-bold mb-6">Contact Us</h1>
        <p className="text-muted-foreground mb-8">
          Have questions or feedback? We'd love to hear from you.
        </p>
        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-primary">location_on</span>
            <p className="text-muted-foreground">123 Educator Way, Nairobi, Kenya</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-primary">phone</span>
            <p className="text-muted-foreground">+254 700 000 000</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-primary">email</span>
            <p className="text-muted-foreground">hello@teachbridge.app</p>
          </div>
          <form className="space-y-4 mt-8">
            <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg border border-outline-variant bg-background" />
            <input type="email" placeholder="Your Email" className="w-full p-3 rounded-lg border border-outline-variant bg-background" />
            <textarea rows={4} placeholder="Your Message" className="w-full p-3 rounded-lg border border-outline-variant bg-background" />
            <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90">Send Message</button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}