export default function Home() {
  const faqs = [
    {
      q: 'How does the skill gap analysis work?',
      a: 'Paste a job description and your team profiles. Our AI extracts required skills, compares them against what your team has, and scores each gap with actionable hiring or training recommendations.'
    },
    {
      q: 'Who is this tool built for?',
      a: 'Engineering managers, HR directors, and startup founders who need to make fast, data-driven decisions about hiring and upskilling without spreadsheet chaos.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. No contracts, no lock-in. Cancel your $15/mo subscription at any time from your billing dashboard and you will not be charged again.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          HR &amp; Hiring Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find skill gaps before they<br />
          <span className="text-[#58a6ff]">hurt productivity</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste a job description, add your team profiles, and get an instant gap report with hiring priorities and training recommendations — powered by AI.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $15 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to explore. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🔍', title: 'AI Skill Extraction', desc: 'Parses job descriptions and resumes to surface required vs available skills automatically.' },
            { icon: '📊', title: 'Gap Score Reports', desc: 'Quantifies each skill gap with a priority score so you know exactly where to act first.' },
            { icon: '🎯', title: 'Hire or Train?', desc: 'Get clear recommendations on whether to upskill existing staff or open a new role.' }
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              'Unlimited gap analyses',
              'AI skill extraction from any text',
              'Hire vs train recommendations',
              'Exportable PDF reports',
              'Up to 50 team member profiles',
              'Priority email support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Employee Skill Gap Finder. All rights reserved.
      </footer>
    </main>
  )
}
