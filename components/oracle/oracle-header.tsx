import { Activity, Settings, HelpCircle, Building2 } from "lucide-react"
import { ORACLE } from "@/lib/oracle-data"

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col justify-center border-l border-panel-line px-4 py-2">
      <span className="label-track text-[9px] text-muted-foreground">{label}</span>
      <span className={`heading-track text-sm font-bold ${accent ? "text-primary" : "text-foreground"}`}>
        {value}
      </span>
    </div>
  )
}

export function OracleHeader() {
  return (
    <header className="relative overflow-hidden rounded-lg border border-panel-line">
      <div
        className="absolute inset-0 bg-cover bg-[center_28%]"
        style={{ backgroundImage: "url(/images/curze-hero.jpeg)" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" aria-hidden />

      <div className="relative flex items-stretch justify-between gap-4 p-5">
        <div className="flex flex-col justify-center">
          <h1 className="heading-track text-4xl font-black tracking-[0.06em] text-foreground drop-shadow-[0_2px_10px_oklch(0_0_0)] md:text-5xl">
            CURZE ORACLE
          </h1>
          <p className="label-track mt-1 text-[11px] font-semibold text-primary">
            World Model · Predict Next States
          </p>
        </div>

        <div className="hidden items-stretch lg:flex">
          <Stat label="Model" value={ORACLE.model} />
          <Stat label="Mode" value={ORACLE.mode} />
          <div className="flex flex-col justify-center border-l border-panel-line px-4 py-2">
            <span className="label-track text-[9px] text-muted-foreground">Status</span>
            <span className="flex items-center gap-1.5 heading-track text-sm font-bold text-primary">
              {ORACLE.status}
              <Activity className="h-3.5 w-3.5 animate-pulse-blood" aria-hidden />
            </span>
          </div>

          <div className="ml-2 flex items-center gap-1 pl-2">
            {[Building2, Settings, HelpCircle].map((Icon, i) => (
              <button
                key={i}
                type="button"
                className="grid h-9 w-9 place-items-center rounded-md border border-panel-line bg-[oklch(0.18_0.014_256_/_70%)] text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
