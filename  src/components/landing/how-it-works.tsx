// src/components/landing/how-it-works.tsx
export function HowItWorks() {
  const steps = [
    {
      step: 1,
      icon: "person_add",
      title: "Create Account",
      description: "Sign up as a student or a school administrator in just a few minutes.",
      color: "primary",
    },
    {
      step: 2,
      icon: "search",
      title: "Find or Post",
      description: "Browse available placements or list new opportunities for trainees.",
      color: "secondary",
    },
    {
      step: 3,
      icon: "handshake",
      title: "Connect & Grow",
      description: "Start the placement journey and build lasting professional connections.",
      color: "primary",
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/5 rounded-full border border-secondary/10 mb-6">
          <span className="text-sm font-bold text-secondary">HOW IT WORKS</span>
        </div>
        <h2 className="font-headline text-4xl font-bold mb-4">Simple Steps to Get Started</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
          Join thousands of student teachers and schools already using TeachBridge to transform the practicum experience.
        </p>
        <div className="grid md:grid-cols-3 gap-6 relative">
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-outline-variant/50 -z-10" />
          {steps.map((step) => (
            <div key={step.step} className="space-y-6">
              <div
                className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center relative border-4 border-surface group transition-all shadow-sm ${
                  step.color === "primary" ? "text-primary" : "text-secondary"
                }`}
              >
                <span className="material-symbols-outlined text-4xl filled">{step.icon}</span>
                <div
                  className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    step.color === "primary" ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  {step.step}
                </div>
              </div>
              <div>
                <h4 className="font-headline text-2xl font-semibold mb-2">{step.title}</h4>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}