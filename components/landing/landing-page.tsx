"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Mic, MicOff } from "lucide-react"
import type { Run } from "@/lib/oracle-data"

const REPO_URL = "https://github.com/enyolanev-bit/lucky-loop"
const PAPER_URL = "https://github.com/enyolanev-bit/lucky-loop#paper"

const LOOP = [
  { n: "01", label: "PREDICT", note: "language world model, before compute" },
  { n: "02", label: "RUN", note: "real code on real hardware" },
  { n: "03", label: "VERIFY", note: "effect vs. seed noise" },
  { n: "04", label: "CLAIM", note: "only what evidence supports" },
]

// Corner registration marks — the "instrument" signature.
function Corners() {
  const base = "pointer-events-none absolute h-2.5 w-2.5 border-[var(--ink-line)]"
  return (
    <>
      <span className={`${base} left-0 top-0 border-l border-t`} aria-hidden />
      <span className={`${base} right-0 top-0 border-r border-t`} aria-hidden />
      <span className={`${base} bottom-0 left-0 border-b border-l`} aria-hidden />
      <span className={`${base} bottom-0 right-0 border-b border-r`} aria-hidden />
    </>
  )
}

// Graduated ruler strip.
function Ruler() {
  return (
    <div className="flex h-3 items-end gap-[3px] overflow-hidden" aria-hidden>
      {Array.from({ length: 80 }).map((_, i) => (
        <span
          key={i}
          className="w-px shrink-0 bg-[var(--ink-line)]"
          style={{ height: i % 10 === 0 ? "12px" : i % 5 === 0 ? "7px" : "4px" }}
        />
      ))}
    </div>
  )
}

function SectionLabel({ children, index }: { children: React.ReactNode; index: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-xs text-[var(--amber)]">{index}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--ink-soft)]">{children}</span>
      <span className="h-px flex-1 bg-[var(--ink-line)]" />
    </div>
  )
}

export function LandingPage({ run }: { run: Run }) {
  const router = useRouter()
  const [query, setQuery] = useState(
    "Does feature scaling improve logistic regression accuracy on breast cancer?",
  )

  // Voice input — Web Speech API (Chrome/Edge). Fills the query field as you speak.
  const [listening, setListening] = useState(false)
  const [voiceSupported, setVoiceSupported] = useState(true)
  const recRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setVoiceSupported(false)
      return
    }
    const rec = new SR()
    rec.lang = "en-US"
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results)
        .map((r: any) => r[0].transcript)
        .join("")
      setQuery(transcript)
    }
    rec.onend = () => setListening(false)
    rec.onerror = () => setListening(false)
    recRef.current = rec
    return () => {
      try {
        rec.stop()
      } catch {
        /* noop */
      }
    }
  }, [])

  const toggleVoice = useCallback(() => {
    const rec = recRef.current
    if (!rec) return
    if (listening) {
      rec.stop()
      setListening(false)
    } else {
      try {
        rec.start()
        setListening(true)
      } catch {
        /* already started */
      }
    }
  }, [listening])

  const { verdict, papers } = run
  const effectNoise = (verdict.effect / verdict.noise).toFixed(1)

  // The Claim Ledger — the heart of the brand: honest record of what survived.
  const ledger = [
    {
      status: "CONFIRMED",
      statusClass: "text-[var(--ok)] border-[var(--ok)]/40 bg-[var(--ok)]/8",
      claim: "Feature scaling improves logistic regression on breast_cancer.",
      metric: `effect/noise = ${effectNoise}`,
      note: "Survives reshuffling across seeds. Reported.",
      struck: false,
    },
    {
      status: "NO EFFECT",
      statusClass: "text-[var(--ink-soft)] border-[var(--ink-line)] bg-[var(--paper-2)]",
      claim: "Language world model beats trivial heuristics on tabular ML.",
      metric: "Δ ≈ 0 over 2 ablations",
      note: "No measurable benefit. Reported anyway — honest negative result.",
      struck: false,
    },
    {
      status: "RETRACTED",
      statusClass: "text-[var(--amber-ink)] border-[var(--amber)]/50 bg-[var(--amber)]/10",
      claim: "Our pipeline reaches +98.7% improvement.",
      metric: "+98.7%",
      note: "Did not reproduce. Our own verifier killed it. Verify before claim — applied to ourselves.",
      struck: true,
    },
  ]

  function submit(e: React.FormEvent) {
    e.preventDefault()
    router.push("/oracle")
  }

  return (
    <div
      className="min-h-screen font-sans text-[var(--ink)]"
      style={
        {
          "--paper": "#f5f1e8",
          "--paper-2": "#efe9dc",
          "--ink": "#26221b",
          "--ink-soft": "#8a8170",
          "--ink-line": "#d8d0bf",
          "--amber": "#c2761f",
          "--amber-ink": "#9a5a13",
          "--ok": "#5b7c4d",
          background: "var(--paper)",
        } as React.CSSProperties
      }
    >
      {/* top bar */}
      <div className="border-b border-[var(--ink-line)]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--amber)]" aria-hidden />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">Lucky Loop</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)]">
            Research Ledger · 2026
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-6">
        {/* hero */}
        <header className="pt-16 md:pt-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--amber-ink)]">
            Autonomous research · evidence-gated
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Predict before compute.
            <br />
            Verify before claim.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--ink-soft)]">
            Lucky Loop is an autonomous ML research agent. It forecasts an experiment&apos;s outcome with a language
            world model, runs the real code, and only claims what the evidence supports — negative results included.
          </p>

          {/* instrument input */}
          <form onSubmit={submit} className="relative mt-10 bg-[var(--paper-2)] p-4 md:p-5">
            <Corners />
            <label htmlFor="prompt" className="sr-only">
              Ask Lucky Loop a research question
            </label>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
              Query · run M1
            </p>
            <textarea
              id="prompt"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={2}
              className="w-full resize-none border-0 bg-transparent font-mono text-[15px] leading-relaxed text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
            />
            <div className="mt-3 flex items-center justify-between border-t border-[var(--ink-line)] pt-3">
              <button
                type="button"
                onClick={toggleVoice}
                disabled={!voiceSupported}
                aria-pressed={listening}
                aria-label={listening ? "Stop voice input" : "Use voice input"}
                title={voiceSupported ? "Speak your query (Web Speech API)" : "Voice input not supported in this browser"}
                className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors disabled:opacity-40 ${
                  listening ? "text-[var(--amber-ink)]" : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                {listening ? (
                  <Mic className="h-4 w-4 animate-pulse" aria-hidden />
                ) : (
                  <MicOff className="h-4 w-4" aria-hidden />
                )}
                {listening ? "Listening…" : "Voice"}
              </button>
              <button
                type="submit"
                className="group flex items-center gap-2 bg-[var(--ink)] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--paper)] transition-colors hover:bg-[var(--amber-ink)]"
              >
                Run the loop
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </button>
            </div>
          </form>
        </header>

        {/* the loop */}
        <section className="mt-20">
          <SectionLabel index="A">The loop</SectionLabel>
          <div className="grid grid-cols-2 gap-px bg-[var(--ink-line)] md:grid-cols-4">
            {LOOP.map((s) => (
              <div key={s.label} className="bg-[var(--paper)] p-5">
                <span className="font-mono text-xs text-[var(--amber)]">{s.n}</span>
                <h3 className="mt-2 font-mono text-sm font-semibold uppercase tracking-[0.12em]">{s.label}</h3>
                <p className="mt-1.5 text-sm leading-snug text-[var(--ink-soft)]">{s.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Ruler />
          </div>
        </section>

        {/* claim ledger */}
        <section className="mt-20">
          <SectionLabel index="B">Claim ledger</SectionLabel>
          <div className="flex flex-col">
            {ledger.map((row, i) => (
              <article
                key={row.status}
                className={`relative grid grid-cols-1 gap-4 border-t border-[var(--ink-line)] py-6 md:grid-cols-[120px_1fr_auto] md:items-start ${
                  i === ledger.length - 1 ? "border-b" : ""
                }`}
              >
                <span
                  className={`inline-flex w-fit items-center border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${row.statusClass}`}
                >
                  {row.status}
                </span>
                <div>
                  <p
                    className={`text-[15px] leading-snug ${
                      row.struck ? "text-[var(--ink-soft)] line-through decoration-[var(--amber)]/70" : "text-[var(--ink)]"
                    }`}
                  >
                    {row.claim}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">{row.note}</p>
                </div>
                <span
                  className={`font-mono text-sm md:text-right ${
                    row.struck ? "text-[var(--amber-ink)] line-through" : "text-[var(--ink)]"
                  }`}
                >
                  {row.metric}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* ablation chart */}
        <section className="mt-20">
          <SectionLabel index="C">Ablation · world model vs baseline</SectionLabel>
          <figure className="border border-[var(--ink-line)] bg-[var(--paper-2)] p-4 md:p-6">
            <img
              src="fig-wm-vs-baseline.png"
              alt="World model vs a one-line cheapest-first baseline: compute saved per dataset, negative on 5 of 6"
              className="mx-auto w-full max-w-2xl"
              width={1056}
              height={550}
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
              Ordering experiments by the world model&apos;s predicted accuracy vs a one-line
              &ldquo;cheapest-first&rdquo; heuristic. Negative = the world model spends more compute.
              Beaten on 5 of 6 datasets — the honest negative result.
            </figcaption>
          </figure>
        </section>

        {/* references */}
        <section className="mt-20">
          <SectionLabel index="D">References · {papers.length}</SectionLabel>
          <ul className="flex flex-col">
            {papers.map((p, i) => (
              <li key={p.ref} className="border-t border-[var(--ink-line)]">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors hover:text-[var(--amber-ink)]"
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--ink-soft)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm">{p.title}</span>
                      <span className="font-mono text-xs text-[var(--ink-soft)]">
                        {p.authors} · {p.ref}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 translate-y-0.5 text-[var(--ink-soft)] transition-colors group-hover:text-[var(--amber-ink)]"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* cta to dashboard */}
        <section className="mt-20">
          <div className="relative bg-[var(--paper-2)] p-8 text-center md:p-12">
            <Corners />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--amber-ink)]">Live instrument</p>
            <h2 className="mx-auto mt-3 max-w-xl text-balance text-2xl font-semibold tracking-tight md:text-3xl">
              See the agent run the loop in real time.
            </h2>
            <Link
              href="/oracle"
              className="group mt-6 inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--paper)] transition-colors hover:bg-[var(--amber-ink)]"
            >
              Open the Oracle
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </section>

        {/* footer */}
        <footer className="mt-16 flex flex-col items-center gap-3 border-t border-[var(--ink-line)] py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)] sm:flex-row sm:justify-between">
          <p>Lucky Loop · {verdict.title.toLowerCase()} · honestly verified</p>
          <nav className="flex items-center gap-6">
            <a href={PAPER_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-[var(--ink)]">
              Paper
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-[var(--ink)]">
              GitHub
            </a>
          </nav>
        </footer>
      </main>
    </div>
  )
}
