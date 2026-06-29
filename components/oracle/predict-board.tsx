"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { Database, ShieldAlert, Crown, Zap, Loader2, Mic, MicOff } from "lucide-react"
import { LENS, type Prediction } from "@/lib/oracle-data"
import { useOracle } from "./oracle-provider"
import { cn } from "@/lib/utils"

/** Voice-first input — Web Speech API (SpeechRecognition). Chrome/Edge. */
function MicButton({ onText }: { onText: (t: string) => void }) {
  const [listening, setListening] = useState(false)
  const [supported, setSupported] = useState(true)
  const recRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setSupported(false)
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
      onText(transcript)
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
  }, [onText])

  const toggle = useCallback(() => {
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

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!supported}
      aria-pressed={listening}
      aria-label={listening ? "Stop listening" : "Speak your query"}
      title={supported ? "Speak your query (Web Speech API)" : "Voice input not supported in this browser"}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors disabled:opacity-40",
        listening
          ? "animate-pulse-blood border-primary/70 bg-primary/25 text-primary shadow-[0_0_16px_oklch(0.55_0.2_25_/_45%)]"
          : "border-panel-line bg-[oklch(0.18_0.014_256_/_70%)] text-muted-foreground hover:text-foreground",
      )}
    >
      {listening ? <Mic className="h-5 w-5" aria-hidden /> : <MicOff className="h-5 w-5" aria-hidden />}
    </button>
  )
}

function ProbBar({ value }: { value: number }) {
  const filled = Math.round(value * 20)
  return (
    <div className="flex h-2.5 gap-px" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <span key={i} className={cn("w-1 rounded-[1px]", i < filled ? "bg-primary" : "bg-[oklch(0.3_0.014_256)]")} />
      ))}
    </div>
  )
}

function PredictionCard({ p }: { p: Prediction }) {
  const { lens } = useOracle()
  const copy = LENS[lens]
  const tone = p.tag?.tone
  const isAnomaly = tone === "anomaly"
  const isTop = tone === "top"
  const tagLabel = isTop ? copy.tags.top : isAnomaly ? copy.tags.anomaly : copy.tags.low
  return (
    <div
      className={cn(
        "group relative flex items-center gap-3 rounded-lg border bg-[oklch(0.19_0.013_256_/_85%)] p-3 transition-colors hover:border-primary/50",
        isTop ? "border-gold/60 shadow-[inset_0_0_24px_oklch(0.7_0.12_85_/_12%)]" : "border-panel-line",
      )}
    >
      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/60 font-mono text-xs font-bold text-gold">
        {p.rank}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-sm font-bold text-foreground">{p.config}</p>
            <p className="font-mono text-[10px] text-muted-foreground">{p.id}</p>
          </div>
          <div className="text-right">
            <p className="label-track text-[8px] text-muted-foreground">{copy.probLabel}</p>
            <p className="heading-track text-lg font-black leading-none text-foreground">{p.probability.toFixed(2)}</p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-sm border border-steel/50 bg-steel/10 px-1.5 py-0.5 font-mono text-[10px] text-steel">
              {copy.accLabel} {p.accLow.toFixed(2)}–{p.accHigh.toFixed(2)}
            </span>
            {p.tag && (
              <span
                className={cn(
                  "label-track flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[8px] font-bold",
                  isAnomaly && "border-primary/60 bg-primary/15 text-primary",
                  isTop && "border-gold/70 bg-gold/15 text-gold",
                  !isAnomaly && !isTop && "border-warn/60 bg-warn/10 text-warn",
                )}
              >
                {isAnomaly && <ShieldAlert className="h-2.5 w-2.5" aria-hidden />}
                {isTop && <Crown className="h-2.5 w-2.5" aria-hidden />}
                {tagLabel}
              </span>
            )}
          </div>
          <ProbBar value={p.probability} />
        </div>
      </div>
    </div>
  )
}

export function PredictBoard() {
  const { run, query, setQuery, start, running, lens } = useOracle()
  const { currentState, predictions, verdict } = run
  const copy = LENS[lens]
  const isLab = lens === "lab"

  return (
    <section className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* current state */}
        <div className="flex flex-col gap-3">
          <h2 className="label-track text-[11px] font-bold text-foreground">Current State</h2>
          <div className="panel-frame flex flex-col gap-3 rounded-lg p-3">
            <div className="flex gap-3">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-md border border-panel-line bg-[oklch(0.16_0.014_256)]">
                <Database className="h-7 w-7 text-steel" aria-hidden />
              </div>
              <div className="min-w-0 space-y-1.5">
                <div>
                  <p className="label-track text-[8px] text-muted-foreground">State ID</p>
                  <p className="font-mono text-sm font-bold text-foreground">{currentState.id}</p>
                </div>
                <div>
                  <p className="label-track text-[8px] text-muted-foreground">Dataset</p>
                  <p className="font-mono text-[13px] text-foreground">{currentState.dataset}</p>
                </div>
              </div>
            </div>
            <div className="border-t border-panel-line pt-2">
              <p className="label-track text-[8px] text-muted-foreground">Sources</p>
              <p className="text-[11px] leading-relaxed text-foreground">{currentState.context}</p>
            </div>
          </div>
          <p className="rounded-md border border-panel-line bg-[oklch(0.16_0.013_256_/_70%)] px-3 py-2 text-[10px] leading-relaxed text-muted-foreground">
            {copy.intro}
          </p>
        </div>

        {/* branch + predictions */}
        <div className="relative flex items-stretch gap-2">
          <div className="hidden w-12 shrink-0 sm:block" aria-hidden>
            <svg viewBox="0 0 48 240" preserveAspectRatio="none" className="h-full w-full">
              <circle cx="6" cy="120" r="5" className="fill-gold" />
              <path d="M6 120 H20 C30 120 30 40 44 40" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              <path d="M6 120 H44" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              <path d="M6 120 H20 C30 120 30 200 44 200" className="fill-none stroke-gold/70" strokeWidth="1.5" />
              {[40, 120, 200].map((y) => (
                <circle key={y} cx="44" cy={y} r="3" className="fill-background stroke-gold" strokeWidth="1.5" />
              ))}
            </svg>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2">
            <p className="label-track text-[11px] font-bold text-foreground">Predicted Next States</p>
            {predictions.map((p) => (
              <PredictionCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </div>

      {/* verdict */}
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border",
          isLab
            ? "border-warn/40 bg-[oklch(0.18_0.02_70_/_50%)]"
            : "border-primary/50 bg-[oklch(0.2_0.04_25_/_55%)] shadow-[inset_0_0_40px_oklch(0.4_0.18_25_/_25%)]",
        )}
      >
        <div className="flex flex-col items-center gap-1 px-6 py-4 text-center">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "label-track rounded-sm border px-2 py-0.5 text-[10px] font-bold",
                isLab ? "border-warn/60 bg-warn/15 text-warn" : "border-primary/70 bg-primary/20 text-primary",
              )}
            >
              VERDICT
            </span>
            <h3
              className={cn(
                "heading-track font-black tracking-wide",
                isLab
                  ? "text-lg text-warn md:text-xl"
                  : "text-2xl text-primary drop-shadow-[0_0_14px_oklch(0.55_0.2_25_/_60%)] md:text-[26px]",
              )}
            >
              {isLab ? verdict.titleLab : verdict.title}
            </h3>
          </div>
          <p className="font-mono text-[13px] text-foreground/90">
            {copy.effectWord} <span className="text-primary">{verdict.effect.toFixed(3)}</span>{" "}
            {verdict.effect >= verdict.noise ? ">" : "<"} {copy.noiseWord}{" "}
            <span className="text-gold">{verdict.noise.toFixed(4)}</span>
          </p>
          <p className={cn("text-sm text-foreground/75", isLab ? "max-w-2xl" : "italic")}>
            {isLab ? verdict.reasonLab : verdict.reason}
          </p>
        </div>
      </div>

      {/* ask the oracle */}
      <form
        onSubmit={(e: React.FormEvent) => {
          e.preventDefault()
          start()
        }}
        className="flex items-center gap-2 rounded-lg border border-panel-line bg-[oklch(0.18_0.013_256_/_80%)] p-2"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isLab
              ? "Query the world model…  (e.g. best model for breast_cancer?)"
              : "Ask the Oracle…  (e.g. best model for breast_cancer?)"
          }
          aria-label={isLab ? "Query the world model" : "Ask the Oracle"}
          className="flex-1 bg-transparent px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <MicButton onText={setQuery} />
        <button
          type="submit"
          disabled={running}
          className="flex h-11 items-center gap-2 rounded-md border border-primary/60 bg-primary/20 px-4 font-bold text-primary transition-colors hover:bg-primary/30 disabled:opacity-60"
        >
          {running ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Zap className="h-5 w-5" aria-hidden />}
          <span className="label-track text-xs">{running ? copy.runBusy : copy.runIdle}</span>
        </button>
      </form>
    </section>
  )
}
