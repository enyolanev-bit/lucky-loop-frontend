import { FileText, Filter, Activity, ExternalLink, Download, Check, ArrowDown } from "lucide-react"
import { PAPERS, TRACES, DIFFS } from "@/lib/oracle-data"

function PanelHead({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-panel-line pb-2">
      <div className="flex items-center gap-2">
        <span className="text-primary">{icon}</span>
        <h2 className="heading-track text-base font-bold text-foreground">{title}</h2>
      </div>
      <button type="button" className="label-track flex items-center gap-1 text-[9px] text-muted-foreground hover:text-foreground">
        View All <ExternalLink className="h-3 w-3" aria-hidden />
      </button>
    </div>
  )
}

function Panel({ children }: { children: React.ReactNode }) {
  return <section className="flex flex-col gap-3 rounded-lg border border-panel-line bg-[oklch(0.17_0.013_256_/_80%)] p-4">{children}</section>
}

export function BottomRow() {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      {/* Papers */}
      <Panel>
        <PanelHead icon={<FileText className="h-4 w-4" aria-hidden />} title="PAPERS" />
        <ul className="flex flex-col gap-3">
          {PAPERS.map((p) => (
            <li key={p.ref} className="flex items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-foreground">{p.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">{p.authors}</p>
              </div>
              <span className="rounded-sm border border-steel/50 bg-steel/10 px-2 py-0.5 font-mono text-[10px] text-steel">
                {p.ref}
              </span>
              <button type="button" aria-label="Download paper" className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-panel-line text-muted-foreground hover:text-foreground">
                <Download className="h-3.5 w-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      {/* Clean Traces */}
      <Panel>
        <PanelHead icon={<Filter className="h-4 w-4" aria-hidden />} title="CLEAN TRACES" />
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="label-track text-[8px] text-muted-foreground">
                <th className="py-1 font-semibold">Time (UTC)</th>
                <th className="py-1 font-semibold">Source</th>
                <th className="py-1 font-semibold">Event</th>
                <th className="py-1 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="text-[11px]">
              {TRACES.map((t, i) => (
                <tr key={i} className="border-t border-panel-line/60">
                  <td className="py-2 pr-2 font-mono text-muted-foreground">{t.time}</td>
                  <td className="max-w-[110px] truncate py-2 pr-2 font-mono text-steel">{t.source}</td>
                  <td className="py-2 pr-2 text-foreground">{t.event}</td>
                  <td className="py-2">
                    <span className="flex items-center gap-1 text-ok">
                      <Check className="h-3 w-3" aria-hidden /> CLEAN
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* State Diffs */}
      <Panel>
        <PanelHead icon={<Activity className="h-4 w-4" aria-hidden />} title="STATE DIFFS" />
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="label-track text-[8px] text-muted-foreground">
                <th className="py-1 font-semibold">Transition</th>
                <th className="py-1 font-semibold">Before</th>
                <th className="py-1 font-semibold">After</th>
                <th className="py-1 font-semibold">Delta</th>
                <th className="py-1 text-right font-semibold">Conf.</th>
              </tr>
            </thead>
            <tbody className="align-top text-[10px]">
              {DIFFS.map((d, i) => (
                <tr key={i} className="border-t border-panel-line/60">
                  <td className="py-2 pr-2 font-mono text-foreground">{d.transition}</td>
                  <td className="py-2 pr-2 text-muted-foreground">
                    <div>Stability: {d.before.stability.toFixed(2)}</div>
                    <div>Order: {d.before.order.toFixed(2)}</div>
                  </td>
                  <td className="py-2 pr-2 text-muted-foreground">
                    <div>Stability: {d.after.stability.toFixed(2)}</div>
                    <div>Order: {d.after.order.toFixed(2)}</div>
                  </td>
                  <td className="py-2 pr-2 text-primary">
                    <div className="flex items-center gap-0.5">
                      <ArrowDown className="h-2.5 w-2.5" aria-hidden /> Stability {d.delta.stability.toFixed(2)}
                    </div>
                    <div className="flex items-center gap-0.5">
                      <ArrowDown className="h-2.5 w-2.5" aria-hidden /> Order {d.delta.order.toFixed(2)}
                    </div>
                  </td>
                  <td className="py-2 text-right heading-track text-sm font-bold text-foreground">
                    {d.conf.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
