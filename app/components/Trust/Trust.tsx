export default function Trust() {
  return (
    <section className="mx-auto max-w-6xl px-6 sm:px-8 py-12 sm:py-16 rounded-2xl border border-white/10 bg-[#111114]">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A24D]/30 bg-[#18181C] text-[#E5C883] text-xs font-mono uppercase tracking-wider">
          Engineering Delivery
        </p>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F2EB]">
          Built with modern web standards.
        </h2>
        <p className="mt-3 text-[#9C968B] max-w-2xl mx-auto text-sm">
          Focused execution from database schema to production deployment.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left">
        {[
          { title: "Fast Delivery", desc: "Scoped MVPs and SaaS releases" },
          { title: "Modern Stack", desc: "Next.js, TypeScript, PostgreSQL & MongoDB" },
          { title: "Security First", desc: "Server-side auth, rate limits & validation" },
          { title: "Production Ready", desc: "Verified interfaces and maintainable codebases" },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-white/10 bg-[#09090B] p-6"
          >
            <h3 className="text-base font-semibold text-[#F5F2EB]">{card.title}</h3>
            <p className="mt-1.5 text-sm text-[#9C968B]">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
