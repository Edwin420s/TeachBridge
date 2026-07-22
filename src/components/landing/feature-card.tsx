import Link from "next/link"

const features = [
  {
    icon: "school",
    title: "For Student Teachers",
    description: "Discover partner schools, check available opportunities and apply with ease.",
    color: "primary",
    href: "/for-students",
  },
  {
    icon: "campaign",
    title: "For Schools",
    description: "Post practice opportunities, review applications and mentor future teachers.",
    color: "secondary",
    href: "/for-schools",
  },
  {
    icon: "menu_book",
    title: "Guidelines & Resources",
    description: "Access all the information you need for a successful teaching practice.",
    color: "primary",
    href: "/resources",
  },
  {
    icon: "info",
    title: "About TeachBridge",
    description: "Learn more about our mission to bridge the gap between students and schools.",
    color: "secondary",
    href: "/about",
  },
]

export function FeatureCard() {
  return (
    <section className="py-20 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-primary/10"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                  feature.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                }`}
              >
                <span className="material-symbols-outlined">{feature.icon}</span>
              </div>
              <h3 className="font-headline text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-6">{feature.description}</p>
              <Link
                href={feature.href}
                className={`font-bold inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform ${
                  feature.color === "primary" ? "text-primary" : "text-secondary"
                }`}
              >
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}