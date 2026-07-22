import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-outline-variant/30 pt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 pb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl filled">school</span>
              <span className="font-headline text-2xl font-bold text-secondary">TeachBridge</span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-8">
              Empowering the next generation of educators by creating seamless connections between talent and opportunity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                <span className="material-symbols-outlined text-lg">public</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                <span className="material-symbols-outlined text-lg">mail</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6">Quick Links</h5>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="/support" className="text-muted-foreground hover:text-primary transition-colors">Support Center</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6">Contact Us</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="material-symbols-outlined text-sm mt-1">location_on</span>
                <span>123 Educator Way, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <span className="material-symbols-outlined text-sm">phone</span>
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <span className="material-symbols-outlined text-sm">email</span>
                <span>hello@teachbridge.app</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-outline-variant/30 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 TeachBridge. Bridging Future Teachers and Schools.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">language</span> English</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">shield</span> SSL Secured</span>
          </div>
        </div>
      </div>
    </footer>
  )
}