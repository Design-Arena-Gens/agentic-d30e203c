import InvestmentAgent from "@/components/InvestmentAgent";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 font-sans text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-6 py-16 md:px-10 lg:px-16">
        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-slate-900/60 px-4 py-2 text-sm text-emerald-300 ring-1 ring-emerald-400/20">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Intelligent Investment Agent
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Build a custom portfolio plan backed by real-time strategy logic.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
            Share your profile and goals, and the agent will craft allocation
            targets, product suggestions, contribution guidance, and a
            prioritized execution roadmap tailored to you.
          </p>
        </header>
        <InvestmentAgent />
        <footer className="mt-12 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Forecasts are heuristic and for educational use only.</p>
          <p className="font-medium text-slate-200">
            Always validate against your own research or a licensed advisor.
          </p>
        </footer>
      </div>
    </main>
  );
}
