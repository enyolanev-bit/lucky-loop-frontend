"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Paperclip, Mic, Plus, ArrowUp, ArrowUpRight, CheckCircle2, MinusCircle, ShieldAlert } from "lucide-react"

const REPO_URL = "https://github.com/enyolanev-bit/lucky-loop"
const PAPER_URL = "https://github.com/enyolanev-bit/lucky-loop#paper"

const TASKS = [
  { label: "Run the verified research loop", href: "/oracle" },
  { label: "See the claim ledger", href: "/oracle" },
  { label: "Read the world-model ablation", href: "/oracle" },
  { label: "Open the paper", href: PAPER_URL, external: true },
]

const FINDINGS = [
  {
    Icon: CheckCircle2,
    tone: "text-emerald-600",
    ring: "bg-emerald-50",
    title: "The loop works",
    body: "End-to-end autonomous research on a real AMD MI300X GPU. One claim survived verification, with an effect-to-noise ratio of 10.7.",
  },
  {
    Icon: MinusCircle,
    tone: "text-slate-500",
    ring: "bg-slate-100",
    title: "Honest negative result",
    body: "Across two controlled ablations, the language world model adds no measurable value over trivial heuristics on tabular ML.",
  },
  {
    Icon: ShieldAlert,
    tone: "text-amber-600",
    ring: "bg-amber-50",
    title: "It caught us",
    body: "Our own pipeline killed an exciting “+98.7%” result that didn’t reproduce. Verify before claim — applied to ourselves.",
  },
]

export function LandingPage() {
  const router = useRouter()
  const [query, setQuery] = useState(
    "Does feature scaling improve logistic regression accuracy on breast cancer?",
  )

  function submit(e: React.FormEvent) {
    e.preventDefault()
    router.push("/oracle")
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <div className="mx-auto flex max-w-3xl flex-col px-6 py-20 md:py-28">
        {/* Hero */}
        <header className="text-center">
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
            Predict before compute.
            <br />
            Verify before claim.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-500">
            Lucky Loop is an autonomous research agent: it forecasts an experiment&apos;s outcome with a language world
            model, runs the real code, and only claims what the evidence supports.
          </p>
        </header>

        {/* Centered prompt box */}
        <form
          onSubmit={submit}
          className="mt-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow focus-within:shadow-md"
        >
          <label htmlFor="prompt" className="sr-only">
            Ask Lucky Loop a research question
          </label>
          <textarea
            id="prompt"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={2}
            className="w-full resize-none border-0 bg-transparent px-1 text-base leading-relaxed text-slate-800 outline-none placeholder:text-slate-400"
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1 text-slate-400">
              <button type="button" aria-label="Attach file" className="rounded-md p-1.5 hover:bg-slate-100 hover:text-slate-600">
                <Paperclip className="h-[18px] w-[18px]" aria-hidden />
              </button>
              <button type="button" aria-label="Use voice" className="rounded-md p-1.5 hover:bg-slate-100 hover:text-slate-600">
                <Mic className="h-[18px] w-[18px]" aria-hidden />
              </button>
              <button type="button" aria-label="Add context" className="rounded-md p-1.5 hover:bg-slate-100 hover:text-slate-600">
                <Plus className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>
            <button
              type="submit"
              aria-label="Run query"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-slate-700"
            >
              <ArrowUp className="h-[18px] w-[18px]" aria-hidden />
            </button>
          </div>
        </form>

        {/* Try a task */}
        <section className="mt-12">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Try a task</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TASKS.map((t) =>
              t.external ? (
                <a
                  key={t.label}
                  href={t.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-600 transition-colors hover:border-slate-300 hover:bg-white"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-blue-500" aria-hidden>
                      •
                    </span>
                    {t.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500" aria-hidden />
                </a>
              ) : (
                <Link
                  key={t.label}
                  href={t.href}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-600 transition-colors hover:border-slate-300 hover:bg-white"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-blue-500" aria-hidden>
                      •
                    </span>
                    {t.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500" aria-hidden />
                </Link>
              ),
            )}
          </div>
        </section>

        {/* What we found */}
        <section className="mt-14">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">What we found</p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {FINDINGS.map(({ Icon, tone, ring, title, body }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full ${ring}`}>
                  <Icon className={`h-5 w-5 ${tone}`} aria-hidden />
                </span>
                <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center gap-4 border-t border-slate-100 pt-8 text-sm text-slate-400 sm:flex-row sm:justify-between">
          <p>Lucky Loop · autonomous research, honestly verified.</p>
          <nav className="flex items-center gap-5">
            <a href={PAPER_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-slate-700">
              Paper
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-slate-700">
              GitHub
            </a>
          </nav>
        </footer>
      </div>
    </div>
  )
}
