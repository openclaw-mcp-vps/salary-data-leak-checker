export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-red-900/30 border border-red-700/50 text-red-400 text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Privacy Alert
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Was Your Salary{" "}
          <span className="text-[#58a6ff]">Leaked Online?</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Salary data surfaces in breaches, HR leaks, and scraped datasets every day.
          Search our aggregated database to find out if your compensation details are exposed — without us ever storing your query.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Check My Salary Data — $4.99
        </a>
        <p className="text-xs text-[#484f58] mt-4">One-time payment. No account required. Results in seconds.</p>
      </section>

      {/* How it works */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Pay Securely", desc: "One-time $4.99 via Lemon Squeezy. No subscription, no account." },
            { step: "2", title: "Enter Your Info", desc: "Provide your name, employer, or email to search the breach dataset." },
            { step: "3", title: "Get Your Report", desc: "Instantly see if your salary data appears in any known public leak." }
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-center">
              <div className="w-9 h-9 rounded-full bg-[#58a6ff]/10 text-[#58a6ff] font-bold flex items-center justify-center mx-auto mb-3 text-sm">
                {item.step}
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-[#8b949e]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Single Search</p>
          <p className="text-5xl font-bold text-white mb-1">$4.99</p>
          <p className="text-[#8b949e] text-sm mb-6">One-time · No subscription</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Search across 50+ breach datasets",
              "Name, email & employer matching",
              "Zero query storage — fully private",
              "Instant results report",
              "Secure checkout via Lemon Squeezy"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Start My Search
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Do you store my search query or personal data?",
              a: "No. Searches are processed in real-time and never written to disk or any database. We have no record of what you searched."
            },
            {
              q: "Where does the salary breach data come from?",
              a: "We aggregate publicly available breach dumps, HR data leaks, and scraped compensation datasets that have appeared on the open web or dark web forums."
            },
            {
              q: "What if my data isn't found?",
              a: "A clean result means your salary information wasn't detected in our current dataset. We recommend re-checking periodically as new leaks emerge."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Salary Leak Checker. For informational purposes only.
      </footer>
    </main>
  );
}
