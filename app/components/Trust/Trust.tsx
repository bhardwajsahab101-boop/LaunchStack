
export default function Trust() {
  return (
    <>

        <section className="bg-app-secondary/40 mx-auto max-w-6xl px-6 sm:px-8 py-10 sm:py-14 mt-8 sm:mt-12 rounded-3xl">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-app/60 bg-app/20 text-app-secondary text-sm">
              Trusted delivery, built for founders
            </p>
            <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-app">
              Built with modern technologies.
            </h2>
            <p className="mt-3 text-app-secondary max-w-2xl mx-auto">
              Fast execution without cutting corners—so your team ships confidently from idea to production.
            </p>
          </div>

          {/* Trust cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-2xl border border-app bg-app/40 p-6 transition-transform hover:-translate-y-0.5 hover:bg-app/55">
              <h3 className="text-lg font-semibold text-app">Fast Delivery</h3>
              <p className="mt-2 text-app-secondary">MVPs built in weeks</p>
            </div>

            <div className="rounded-2xl border border-app bg-app/40 p-6 transition-transform hover:-translate-y-0.5 hover:bg-app/55">
              <h3 className="text-lg font-semibold text-app">Modern Stack</h3>
              <p className="mt-2 text-app-secondary">Next.js, Node, PostgreSQL</p>
            </div>

            <div className="rounded-2xl border border-app bg-app/40 p-6 transition-transform hover:-translate-y-0.5 hover:bg-app/55">
              <h3 className="text-lg font-semibold text-app">Startup Focused</h3>
              <p className="mt-2 text-app-secondary">Built for early-stage founders</p>
            </div>

            <div className="rounded-2xl border border-app bg-app/40 p-6 transition-transform hover:-translate-y-0.5 hover:bg-app/55">
              <h3 className="text-lg font-semibold text-app">Deployment Ready</h3>
              <p className="mt-2 text-app-secondary">Production-ready systems</p>
            </div>
          </div>

          {/* Tech stack (simple monochrome “logos” pills) */}
          <div className="mt-10">
            <h3 className="text-sm sm:text-base font-semibold text-app text-center">Tech stack</h3>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {[
                "Next.js",
                "React",
                "Node.js",
                "PostgreSQL",
                "Docker",
                "AWS / Vercel",
                "Tailwind",
                "Firebase",
                "Prisma",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full border border-app/70 bg-app/20 text-app-secondary text-xs sm:text-sm"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="mt-4 text-center text-app-secondary text-sm">
              Minimal. Familiar. Production-oriented.
            </p>
          </div>
        </section>
    </>
  )
}

