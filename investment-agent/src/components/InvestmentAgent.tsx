'use client';

import { FormEvent, useMemo, useState } from "react";
import { macroThemes, marketHighlights } from "@/data/market";
import {
  InvestmentPlan,
  InvestorProfile,
  generatePlan,
} from "@/lib/generatePlan";

const defaultProfile: InvestorProfile = {
  age: 34,
  startingCapital: 65000,
  monthlyContribution: 1200,
  riskTolerance: "balanced",
  horizon: "long",
  goalFocus: "wealth-building",
  knowledgeLevel: "intermediate",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const compactCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

function formatCompactCurrency(value: number) {
  return compactCurrencyFormatter.format(value);
}

function formatPercent(value: number) {
  return percentFormatter.format(value);
}

export default function InvestmentAgent() {
  const [profile, setProfile] = useState<InvestorProfile>(defaultProfile);
  const [plan, setPlan] = useState<InvestmentPlan>(() =>
    generatePlan(defaultProfile),
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const contributionSplit = useMemo(() => {
    const total =
      plan.contributionPlan.fiveYearHighCase -
      plan.contributionPlan.fiveYearLowCase;
    return total <= 0 ? 0 : (plan.contributionPlan.fiveYearProjection - plan.contributionPlan.fiveYearLowCase) / total;
  }, [plan]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    window.setTimeout(() => {
      setPlan(generatePlan(profile));
      setIsGenerating(false);
    }, 260);
  };

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <section className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 shadow-lg shadow-slate-950/40 backdrop-blur">
        <form className="grid gap-5" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Investor Profile
              </h2>
              <p className="text-sm text-slate-400">
                Adjust inputs and the agent recalibrates your playbook.
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400/90 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200 disabled:cursor-not-allowed disabled:bg-emerald-300/40"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-950" />
                  Crunching...
                </span>
              ) : (
                "Regenerate Plan"
              )}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Age
              </span>
              <input
                type="number"
                min={18}
                max={80}
                value={profile.age}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    age: Number(event.target.value),
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              />
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Starting Capital
              </span>
              <input
                type="number"
                min={0}
                step={1000}
                value={profile.startingCapital}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    startingCapital: Number(event.target.value),
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              />
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Monthly Contribution
              </span>
              <input
                type="number"
                min={0}
                step={100}
                value={profile.monthlyContribution}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    monthlyContribution: Number(event.target.value),
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              />
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Risk Tolerance
              </span>
              <select
                value={profile.riskTolerance}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    riskTolerance: event.target.value as InvestorProfile["riskTolerance"],
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              >
                <option value="conservative">Conservative</option>
                <option value="balanced">Balanced</option>
                <option value="growth">Growth</option>
                <option value="aggressive">Aggressive</option>
              </select>
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Time Horizon
              </span>
              <select
                value={profile.horizon}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    horizon: event.target.value as InvestorProfile["horizon"],
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              >
                <option value="short">0-4 Years</option>
                <option value="medium">5-9 Years</option>
                <option value="long">10+ Years</option>
              </select>
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Primary Goal
              </span>
              <select
                value={profile.goalFocus}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    goalFocus: event.target.value as InvestorProfile["goalFocus"],
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              >
                <option value="wealth-building">Wealth Building</option>
                <option value="retirement">Retirement</option>
                <option value="income">Income Focus</option>
                <option value="education">Education Funding</option>
              </select>
            </label>

            <label className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-950/60 p-4 transition hover:border-emerald-400/30">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Investing Experience
              </span>
              <select
                value={profile.knowledgeLevel}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    knowledgeLevel: event.target.value as InvestorProfile["knowledgeLevel"],
                  }))
                }
                className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300/50 focus:ring-2 focus:ring-emerald-300/30"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </label>
          </div>
        </form>
      </section>

      <aside className="flex flex-col gap-4">
        <div className="rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-500/10 via-slate-900/70 to-slate-950 p-6 shadow-lg shadow-emerald-900/30">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
            Strategy Snapshot
          </h3>
          <p className="mt-2 text-lg font-medium text-white">
            {plan.summary}
          </p>
          <dl className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-900/60 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                Risk Score
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-emerald-300">
                {plan.riskScore}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-900/60 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                Expected Return
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-emerald-300">
                {formatPercent(plan.expectedReturn)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-900/60 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                Volatility Budget
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-emerald-300">
                {formatPercent(plan.volatility)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-900/60 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                5 Year Projection
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-emerald-300">
                {formatCompactCurrency(plan.contributionPlan.fiveYearProjection)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 rounded-2xl border border-white/5 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Projection Range
            </p>
            <div className="mt-3 h-3 w-full rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-200"
                style={{ width: `${Math.round(contributionSplit * 100)}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
              <span>Low {formatCompactCurrency(plan.contributionPlan.fiveYearLowCase)}</span>
              <span>Base {formatCompactCurrency(plan.contributionPlan.fiveYearProjection)}</span>
              <span>High {formatCompactCurrency(plan.contributionPlan.fiveYearHighCase)}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Market Intelligence
          </h3>
          <div className="mt-4 space-y-4">
            {marketHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/5 bg-slate-950/40 p-4"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-200">
                    {item.title}
                  </span>
                  <span className="text-emerald-300">{item.change}</span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                  {item.metric}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.narrative}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <section className="lg:col-span-2 grid gap-6">
        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Allocation Blueprint
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {plan.allocation.map((slice) => (
              <div
                key={slice.label}
                className="rounded-2xl border border-white/5 bg-slate-950/50 p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-100">
                    {slice.label}
                  </p>
                  <span className="text-lg font-semibold text-emerald-300">
                    {slice.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-200"
                    style={{ width: `${slice.percentage}%` }}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {slice.rationale}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
                  {slice.products.map((product) => (
                    <span
                      key={product}
                      className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Contribution Engine
            </h3>
            <dl className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between rounded-2xl border border-white/0 bg-slate-950/50 px-4 py-3">
                <dt className="text-slate-400">Monthly Auto-Transfer</dt>
                <dd className="font-semibold">
                  {formatCurrency(plan.contributionPlan.monthlyContribution)}
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/0 bg-slate-950/40 px-4 py-3">
                <dt className="text-slate-400">Annualized Fuel</dt>
                <dd className="font-semibold">
                  {formatCurrency(plan.contributionPlan.annualContribution)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-slate-300">
              Automate transfers on payday, and reinvest dividends to compound
              faster. Review contribution size annually or after income shifts.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Scenario Guardrails
            </h3>
            <div className="mt-4 space-y-3">
              {plan.scenarios.map((scenario) => (
                <div
                  key={scenario.label}
                  className="rounded-2xl border border-white/5 bg-slate-950/50 p-4"
                >
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <span className="font-semibold">{scenario.label}</span>
                    <span className="text-emerald-300">
                      {formatCompactCurrency(scenario.expectedValue)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {scenario.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Execution Roadmap
            </h3>
            <div className="mt-4 space-y-4">
              {plan.roadmap.map((stage) => (
                <div
                  key={stage.title}
                  className="rounded-2xl border border-white/5 bg-slate-950/40 p-5"
                >
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-semibold text-slate-200">
                      {stage.title}
                    </p>
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                      {stage.horizon}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {stage.actions.map((action) => (
                      <li key={action} className="flex gap-2">
                        <span className="mt-1 grid h-2 w-2 flex-none place-items-center rounded-full bg-emerald-300" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Guardrails & Themes
            </h3>
            <div className="mt-4 space-y-4">
              {plan.guardrails.map((guardrail) => (
                <div
                  key={guardrail.title}
                  className="rounded-2xl border border-white/5 bg-slate-950/40 p-4"
                >
                  <p className="text-sm font-semibold text-slate-100">
                    {guardrail.title}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-300">
                    {guardrail.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-emerald-200">
                Macro Themes To Watch
              </h4>
              <ul className="mt-3 space-y-3 text-xs text-emerald-100">
                {macroThemes.map((theme) => (
                  <li key={theme.title}>
                    <p className="font-semibold text-sm">{theme.title}</p>
                    <p className="mt-1 text-emerald-100/80">{theme.focus}</p>
                    <p className="mt-1 text-emerald-100/60">{theme.action}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Agent Commentary
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {plan.keyInsights.map((insight) => (
              <li
                key={insight}
                className="flex gap-3 rounded-2xl border border-white/5 bg-slate-950/50 p-4"
              >
                <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-emerald-300" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
