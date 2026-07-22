export function StatsSection() {
  const stats = [
    { icon: "groups", value: "2,500+", label: "Student Teachers" },
    { icon: "account_balance", value: "350+", label: "Partner Schools" },
    { icon: "assignment_turned_in", value: "5,000+", label: "Placements Completed" },
    { icon: "verified_user", value: "100%", label: "Trusted & Secure" },
  ]

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-primary rounded-[32px] p-12 text-primary-foreground grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-container/40 rounded-full blur-3xl" />
          {stats.map((stat) => (
            <div key={stat.label} className="relative z-10">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-80">{stat.icon}</span>
              <div className="text-[40px] font-bold leading-tight">{stat.value}</div>
              <p className="text-primary-fixed-dim text-sm font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}