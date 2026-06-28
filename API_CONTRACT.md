# Curze Oracle — Frontend ↔ Backend API Contract

This frontend (`lucky-loop-frontend`) renders a Track 3 autonomous research loop.
It talks to the backend through **one single seam**: the `getRun()` function in
[`lib/oracle-data.ts`](./lib/oracle-data.ts).

> As long as the backend returns an object matching the **`Run`** shape below,
> the entire UI (predictions, verdict, pipeline, views, voice) wires up
> automatically. Nothing else needs to change.

---

## 1. The seam

Today `getRun()` returns embedded demo data so the UI works offline.
To go live, replace its body with a fetch:

```ts
export async function getRun(): Promise<Run> {
  const res = await fetch("/api/run", { cache: "no-store" })
  return (await res.json()) as Run
}
```

Suggested endpoint: **`GET /api/run`** (or `POST /api/run` with `{ query }` once
free-text questions drive the loop). It must return a JSON body shaped like `Run`.

---

## 2. The `Run` type (source of truth)

```ts
type Run = {
  currentState: { id: string; dataset: string; context: string }
  predictions: Prediction[]   // ranked candidate pipelines (before compute)
  pipeline: PipelineStep[]    // the autonomous loop steps + live log + voice line
  verdict: Verdict            // the deterministic verifier's gate
  papers: Paper[]             // literature review (arXiv)
  traces: Trace[]             // provenance: claim/result → source
  diffs: Diff[]               // experiment analysis: how each transform moved accuracy
  findings: Finding[]         // headline stats
}

type Prediction = {
  rank: number
  id: string
  config: string              // e.g. "logistic_regression + scale"
  accLow: number              // predicted accuracy interval, low
  accHigh: number             // predicted accuracy interval, high
  probability: number         // policy score in [0,1] — bars use this width
  tag?: { label: string; tone: "top" | "anomaly" | "low" }
}

type PipelineStep = {
  key: string                 // "scout" | "fetch" | "extract" | "predict" | "run" | "cross" | "report"
  title: string               // shown in pipeline panel
  detail: string
  speak: string               // line narrated aloud when this step runs (Web Speech API)
  log: LogLine[]              // streamed into the live log when this step runs
}

type LogLine = { tag: string; text: string; tone?: "info" | "ok" | "miss" | "alert" }

type Verdict = {
  state: "BLOCKED" | "CONFIRMED"
  title: string               // ORACLE register, e.g. "CLAIM BLOCKED"
  titleLab: string            // LAB register, e.g. "NO SIGNIFICANT DIFFERENCE"
  reason: string              // ORACLE register prose
  reasonLab: string           // LAB register prose (statistical)
  effect: number              // observed effect size
  noise: number               // across-seed std / seed noise
}

type Paper = { title: string; authors: string; ref: string; url: string }
type Trace = { time: string; source: string; event: string }
type Diff = { step: string; before: number; after: number; delta: number }
type Finding = { stat: string; label: string }
```

### Field notes for the backend
- **`predictions[].probability`** drives the probability bar widths. Make them
  distinct and sum-meaningful (e.g. softmax over candidate scores).
- **`tag.tone`**: exactly one `"top"` (best candidate), optionally one `"anomaly"`,
  and `"low"` for low-confidence. The UI styles them differently.
- **`verdict`** carries both registers. The header **ORACLE / LAB** toggle picks
  which copy to show — always send both `title`/`titleLab` and `reason`/`reasonLab`.
- **`pipeline[].speak`** is read aloud only when VOICE is on. Keep it one sentence.
- **`pipeline[].log`** lines stream during that step; `tone` colors them
  (`alert` = red, `ok` = green, `miss` = amber, `info`/undefined = neutral).

---

## 3. Example payload

```json
{
  "currentState": {
    "id": "s_7C1A92F",
    "dataset": "breast_cancer",
    "context": "Sources ingested · 4 papers · 87 claims extracted"
  },
  "predictions": [
    { "rank": 1, "id": "s_7C1AA3D1", "config": "logistic_regression + scale", "accLow": 0.95, "accHigh": 0.97, "probability": 0.62, "tag": { "label": "TOP OUTCOME", "tone": "top" } },
    { "rank": 2, "id": "s_7C1AB7E9", "config": "random_forest", "accLow": 0.93, "accHigh": 0.96, "probability": 0.24, "tag": { "label": "ANOMALY", "tone": "anomaly" } },
    { "rank": 3, "id": "s_7C1AC4F6", "config": "svc (rbf)", "accLow": 0.90, "accHigh": 0.94, "probability": 0.14, "tag": { "label": "LOW CONFIDENCE", "tone": "low" } }
  ],
  "pipeline": [
    { "key": "run", "title": "RUN EXPERIMENT", "detail": "real sklearn · 5-fold CV", "speak": "Running the real experiment.", "log": [ { "tag": "RUN", "text": "logreg 0.951 → scaled 0.979 (+0.028)", "tone": "ok" } ] }
  ],
  "verdict": {
    "state": "BLOCKED",
    "title": "CLAIM BLOCKED",
    "titleLab": "NO SIGNIFICANT DIFFERENCE",
    "reason": "A single split is an omen, not a truth.",
    "reasonLab": "Observed effect (0.021) is smaller than the across-seed std (0.028).",
    "effect": 0.021,
    "noise": 0.028
  },
  "papers": [
    { "title": "Qwen-AgentWorld", "authors": "Qwen Team · 2026", "ref": "arXiv:2606.24597", "url": "https://arxiv.org/abs/2606.24597" }
  ],
  "traces": [ { "time": "13:47:18", "source": "arXiv:2606.24597", "event": "Extracted 31 claims" } ],
  "diffs": [ { "step": "+ StandardScaler", "before": 0.951, "after": 0.979, "delta": 0.028 } ],
  "findings": [ { "stat": "r = 0.45", "label": "calibration → compute saved" } ]
}
```

---

## 4. Division of work
- **Frontend (this repo, `lucky-loop-frontend`)**: UI, views, voice, registers.
  Owns the `Run` type. Do not change field names without telling the backend.
- **Backend (`lucky-loop`)**: runs the real loop (arXiv crawl, sklearn compute,
  verifier) and returns a `Run`-shaped JSON from `/api/run`.

When integrating, either merge this UI into `lucky-loop`, or keep two repos and
point `getRun()` at the backend's deployed URL.
