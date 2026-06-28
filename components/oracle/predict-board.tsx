"use client"

import type React from "react"
import { useState } from "react"
import { Globe2, Zap, Skull } from "lucide-react"
import { CURRENT_STATE, ORACLE, OUTCOMES, VERDICT } from "@/lib/oracle-data"
import { cn } from "@/lib/utils"

function ProbBar({ value }: { value: number }) {
  const filled = Math.round(value * 20)
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex h-2.5 gap-px">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "w-1 rounded-[1px]",
              i < filled ? "bg-primary" : "bg-[oklch(0.3_0.014_256)]",
            )}
          />
        ))}
      </div>
    </div>
  )
}

function OutcomeCard({ outcome }: { outcome: (typeof OUTCOMES)[number] }) {
  const isAnomaly = outcome.tag.tone === "anomaly"
  return (
    <div className="group relative flex items-center gap-3 rounded-lg border border-panel-line bg-[oklch(0.19_0.013_256_/_85%)] p-2.5 transition-colors hover:border-primary/50">
      <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/60 text-xs font-bold text-gold">
        {outcome.rank}
      </div>
      <div className={cn("h-14 w-20 shrink-0 rounded-md border border-panel-line bg-gradient-to-br", outcome.art)} />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="label-track text-[8px] text-muted-foreground">State ID</p>
            <p className="font-mono text-sm font-bold text-foreground">{outcome.id}</p>
          </div>
          <div className="text-right">
            <p className="label-track text-[8px] text-muted-foreground">Probability</p>
            <p className="heading-track text-lg font-black leading-none text-foreground">
              {outcome.probability.toFixed(2)}
            </p>
          </div>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "label-track rounded-sm border px-1.5 py-0.5 text-[8px] font-bold",
                isAnomaly
                  ? "border-primary/60 bg-primary/15 text-primary"
                  : "border-panel-line bg-[oklch(0.26_0.012_256)] text-muted-foreground",
              )}
            >
              {outcome.tag.label}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Skull className="h-3 w-3 text-primary/70" aria-hidden />
              {outcome.cause}
            </span>
          </div>
          <ProbBar value={outcome.probability} />
        </div>
      </div>
    </div>
  )
}

export function PredictBoard() {
  const [q, setQ] = useState("")

  return (
    <section className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* current state */}
        <div className="flex flex-col gap-3">
          <h2 className="label-track text-[11px] font-bold text-foreground">Current State</h2>
          <div className="panel-frame rounded-lg p-3">
            <div className="flex gap-3">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-md border border-panel-line bg-[oklch(0.16_0.014_256)]">
                <Globe2 className="h-9 w-9 text-steel" aria-hidden />
              </div>
              <div className="min-w-0 space-y-1.5 text-[11px]">
                <div>
                  <p className="label-track text-[8px] text-muted-foreground">State ID</p>
                  <p className="font-mono text-sm font-bold text-foreground">{CURRENT_STATE.id}</p>
                </div>
                <div>
                  <p className="label-track text-[8px] text-muted-foreground">Timestamp (UTC)</p>
                  <p className="font-mono text-foreground">{CURRENT_STATE.timestamp}</p>
                </div>
              </div>
            </div>
            <div className="mt-2 border-t border-panel-line pt-2">
              <p className="label-track text-[8px] text-muted-foreground">Context</p>
              <p className="text-[11px] leading-relaxed text-foreground">{CURRENT_STATE.context}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="panel-frame rounded-lg p-3">
              <p className="label-track text-[8px] text-muted-foreground">Horizon</p>
              <p className="heading-track text-lg font-bold text-foreground">{ORACLE.horizon}</p>
            </div>
            <div className="panel-frame rounded-lg p-3">
              <p className="label-track text-[8px] text-muted-foreground">Temperature</p>
              <p className="heading-track text-lg font-bold text-foreground">{ORACLE.temperature}</p>
            </div>
          </div>
        </div>

        {/* branch + outcomes */}
        <div className="relative flex items-stretch gap-2">
          <div className="hidden w-12 shrink-0 sm:block" aria-hidden>
            <svg viewBox="0 0 48 220" preserveAspectRatio="none" className="h-full w-full">
              <circle cx="6" cy="110" r="5" className="fill-gold" />
              <path d="M6 110 H20 C30 110 30 36 44 36" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              <path d="M6 110 H44" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              <path d="M6 110 H20 C30 110 30 184 44 184" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              {[36, 110, 184].map((y) => (
                <circle key={y} cx="44" cy={y} r="3" className="fill-background stroke-gold" strokeWidth="1.5" />
              ))}
            </svg>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2">
            {OUTCOMES.map((o) => (
              <OutcomeCard key={o.id} outcome={o} />
            ))}
          </div>
        </div>
      </div>

      {/* verdict */}
      <div className="relative overflow-hidden rounded-lg border border-primary/50 bg-[oklch(0.2_0.04_25_/_55%)] shadow-[inset_0_0_40px_oklch(0.4_0.18_25_/_25%)]">
        <div className="flex items-center justify-center gap-5 px-6 py-4 text-center">
          <Skull className="hidden h-9 w-9 shrink-0 text-primary sm:block" aria-hidden />
          <div>
            <p className="label-track text-[10px] font-semibold text-muted-foreground">Verdict (Top Outcome)</p>
            <h3 className="heading-track text-2xl font-black tracking-wide text-primary drop-shadow-[0_0_14px_oklch(0.55_0.2_25_/_60%)] md:text-3xl">
              {VERDICT.title}
            </h3>
            <p className="mt-0.5 text-sm text-foreground/80">{VERDICT.subtitle}</p>
          </div>
          <Skull className="hidden h-9 w-9 shrink-0 text-primary sm:block" aria-hidden />
        </div>
      </div>

      {/* ask */}
      <form
        onSubmit={(e: React.FormEvent) => e.preventDefault()}
        className="flex items-center gap-2 rounded-lg border border-panel-line bg-[oklch(0.18_0.013_256_/_80%)] p-2"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask Curze..."
          aria-label="Ask Curze"
          className="flex-1 bg-transparent px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run prediction"
          className="grid h-11 w-12 place-items-center rounded-md border border-primary/60 bg-primary/20 text-primary transition-colors hover:bg-primary/30"
        >
          <Zap className="h-5 w-5" aria-hidden />
        </button>
      </form>
    </section>
  )
}
