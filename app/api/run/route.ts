import { NextResponse } from "next/server"
import { getRun, type Run } from "@/lib/oracle-data"

// ============================================================================
// POST /api/run  — the single backend seam for the CURZE ORACLE UI.
//
// Request  body : { "query": string }          (e.g. "best model for breast_cancer?")
// Response body : Run                            (see lib/oracle-data.ts for the type)
//
// FOR ICHAM / BACKEND:
//   This currently returns the embedded fixture so the UI works end-to-end.
//   Replace the body of `buildRun()` with your real autonomous research loop.
//   As long as you return an object that matches the `Run` type, the entire
//   UI (predictions, verdict, pipeline, papers, traces, diffs, findings) wires
//   up with zero front-end changes. Do NOT rename any field.
// ============================================================================

export const dynamic = "force-dynamic"

async function buildRun(query: string): Promise<Run> {
  // Serves the backend exporter's real run via getRun() (lib/run.data.json,
  // produced by lucky-loop scripts/export_run.py). `query` is accepted for the
  // future live loop but ignored while we serve a precomputed real run.
  void query
  return getRun()
}

export async function POST(request: Request) {
  let query = ""
  try {
    const body = await request.json()
    query = typeof body?.query === "string" ? body.query : ""
  } catch {
    // empty/invalid body is fine — fall back to the default run
  }

  try {
    const run = await buildRun(query)
    return NextResponse.json(run)
  } catch (err) {
    console.log("[v0] /api/run failed:", err)
    return NextResponse.json({ error: "run_failed" }, { status: 500 })
  }
}

// Convenience: GET returns the same default run for quick browser checks.
export async function GET() {
  return NextResponse.json(await getRun())
}
