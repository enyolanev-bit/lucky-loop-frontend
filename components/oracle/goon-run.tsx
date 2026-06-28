import { Globe2, FileText, Feather, ShieldCheck, Filter, BrainCircuit, Skull } from "lucide-react"
import { PIPELINE, LOG, type PipelineStep } from "@/lib/oracle-data"
import { cn } from "@/lib/utils"

const STEP_ICONS = [Globe2, FileText, Feather, ShieldCheck, Filter, BrainCircuit]

function StatusBadge({ status }: { status: PipelineStep["status"] }) {
  const styles: Record<PipelineStep["status"], string> = {
    RUNNING: "border-steel/60 bg-steel/15 text-steel",
    DONE: "border-ok/60 bg-ok/15 text-ok",
    QUEUED: "border-warn/60 bg-warn/15 text-warn",
  }
  return (
    <span className={cn("label-track rounded-sm border px-2 py-0.5 text-[9px] font-bold", styles[status])}>
      {status}
    </span>
  )
}

export function GoonRun() {
  return (
    <section className="flex h-full flex-col gap-3 rounded-lg border border-panel-line bg-[oklch(0.17_0.013_256_/_80%)] p-4">
      <div className="flex items-center gap-2 border-b border-panel-line pb-3">
        <Skull className="h-6 w-6 text-foreground" aria-hidden />
        <div>
          <h2 className="heading-track text-xl font-black text-foreground">GOON RUN</h2>
          <p className="label-track text-[9px] text-muted-foreground">Auto-Research Pipeline</p>
        </div>
      </div>

      <ol className="flex flex-col gap-2">
        {PIPELINE.map((step, i) => {
          const Icon = STEP_ICONS[i]
          return (
            <li
              key={step.n}
              className="flex items-center gap-3 rounded-md border border-panel-line bg-[oklch(0.19_0.013_256_/_70%)] px-3 py-2"
            >
              <span className="heading-track w-3 text-sm font-bold text-muted-foreground">{step.n}</span>
              <Icon className="h-4 w-4 shrink-0 text-steel" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="label-track text-[11px] font-bold text-foreground">{step.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">{step.detail}</p>
              </div>
              <StatusBadge status={step.status} />
            </li>
          )
        })}
      </ol>

      <div className="mt-1 flex items-center justify-between border-t border-panel-line pt-3">
        <h3 className="label-track text-[10px] font-bold text-foreground">Goon Run Log (Live)</h3>
        <button type="button" className="label-track text-[9px] text-muted-foreground hover:text-foreground">
          Clear
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-hidden rounded-md border border-panel-line bg-[oklch(0.13_0.012_256)] p-3 font-mono text-[11px] leading-relaxed">
        {LOG.map((line, i) => (
          <p key={i} className={cn(line.alert ? "text-primary animate-pulse-blood" : "text-muted-foreground")}>
            <span className="text-foreground/50">{line.time}</span>{" "}
            <span className={cn(line.alert ? "text-primary" : "text-steel")}>[{line.tag}]</span> {line.text}
          </p>
        ))}
      </div>
    </section>
  )
}
