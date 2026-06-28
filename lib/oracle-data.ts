export const ORACLE = {
  model: "NIGHTFALL v2.7",
  mode: "PREDICT",
  status: "AWAKE",
  user: "NIGHT HAUNTER",
  clearance: "DREAD",
  queryId: "Q_20250524_134711_7C1A9F2B",
  tokens: "18,742",
  context: "128K",
  horizon: "3 STEPS",
  temperature: "0.20",
  motto: "THE FUTURE IS A CRIME.",
} as const

export const CURRENT_STATE = {
  id: "S_7C1A9F2B",
  timestamp: "2025-05-24 13:47:11",
  context: "User question ingested and sources retrieved.",
} as const

export type Outcome = {
  rank: number
  id: string
  probability: number
  tag: { label: string; tone: "anomaly" | "low" }
  cause: string
  art: string
}

export const OUTCOMES: Outcome[] = [
  {
    rank: 1,
    id: "S_7C1AA3D1",
    probability: 0.62,
    tag: { label: "ANOMALY", tone: "anomaly" },
    cause: "Structural Collapse",
    art: "from-[oklch(0.3_0.04_25)] to-[oklch(0.18_0.02_256)]",
  },
  {
    rank: 2,
    id: "S_7C1AB7E9",
    probability: 0.24,
    tag: { label: "ANOMALY", tone: "anomaly" },
    cause: "Civic Unrest",
    art: "from-[oklch(0.28_0.03_60)] to-[oklch(0.18_0.02_256)]",
  },
  {
    rank: 3,
    id: "S_7C1AC4F6",
    probability: 0.14,
    tag: { label: "LOW CONFIDENCE", tone: "low" },
    cause: "Data Sparse",
    art: "from-[oklch(0.3_0.04_235)] to-[oklch(0.18_0.02_256)]",
  },
]

export const VERDICT = {
  title: "SUFFERING IS INEVITABLE.",
  subtitle: "The path ahead bleeds. Resistance is a prelude to ruin.",
} as const

export type PipelineStep = {
  n: number
  title: string
  detail: string
  status: "RUNNING" | "DONE" | "QUEUED"
}

export const PIPELINE: PipelineStep[] = [
  { n: 1, title: "SCOUT WEB", detail: "Searching sources...", status: "RUNNING" },
  { n: 2, title: "FETCH PAPERS", detail: "23/23 fetched", status: "DONE" },
  { n: 3, title: "EXTRACT CLAIMS", detail: "412 claims extracted", status: "DONE" },
  { n: 4, title: "CROSS-CHECK", detail: "387/412 verified", status: "RUNNING" },
  { n: 5, title: "CLEAN TRACE", detail: "Building provenance...", status: "QUEUED" },
  { n: 6, title: "FEED MODEL", detail: "Queue position: 1", status: "QUEUED" },
]

export type LogLine = { time: string; tag: string; text: string; alert?: boolean }

export const LOG: LogLine[] = [
  { time: "13:47:09", tag: "SCOUT", text: "Found 142 sources" },
  { time: "13:47:12", tag: "FETCH", text: "arXiv:2505.12345 downloaded" },
  { time: "13:47:13", tag: "FETCH", text: "doi:10.1007/s11432-024-09876-5" },
  { time: "13:47:15", tag: "EXTRACT", text: "19 claims from s11432-024..." },
  { time: "13:47:18", tag: "CROSS", text: "Claim 289 verified" },
  { time: "13:47:20", tag: "SCOUT", text: "Expanding search frontier..." },
  { time: "13:47:21", tag: "ANOMALY", text: "Conflict spike detected", alert: true },
]

export const PAPERS = [
  {
    title: "Causal World Models for Long-Horizon Control",
    authors: "Hafner, Danijar, et al.  ·  ICML 2024",
    ref: "arXiv:2401.01234",
  },
  {
    title: "Towards Reliable State Prediction in Non-Stationary Environments",
    authors: "Raghu, Maithra et al.  ·  NeurIPS 2023",
    ref: "doi:10.5555/3610613610",
  },
  {
    title: "Uncertainty Quantification in World Models via Ensembles",
    authors: "Amos, Brandon et al.  ·  ICML 2023",
    ref: "arXiv:2302.12345",
  },
]

export const TRACES = [
  { time: "13:47:18", source: "arXiv:2505.12345", event: "Extracted 24 claims" },
  { time: "13:47:16", source: "doi:10.1007/s11432-024-09876-5", event: "Extracted 19 claims" },
  { time: "13:47:14", source: "pubmed:39912345", event: "Extracted 12 claims" },
  { time: "13:47:12", source: "arXiv:2401.01234", event: "Extracted 27 claims" },
  { time: "13:47:10", source: "www.nature.com/nnano", event: "Extracted 31 claims" },
]

export const DIFFS = [
  {
    transition: "S_7C1A9F2B → S_7C1AA3D1",
    before: { stability: 0.71, order: 0.65 },
    after: { stability: 0.17, order: 0.21 },
    delta: { stability: -0.54, order: -0.44 },
    conf: 0.62,
  },
  {
    transition: "S_7C1A9F2B → S_7C1AB7E9",
    before: { stability: 0.71, order: 0.65 },
    after: { stability: 0.38, order: 0.42 },
    delta: { stability: -0.33, order: -0.23 },
    conf: 0.24,
  },
  {
    transition: "S_7C1A9F2B → S_7C1AC4F6",
    before: { stability: 0.71, order: 0.65 },
    after: { stability: 0.29, order: 0.31 },
    delta: { stability: -0.42, order: -0.34 },
    conf: 0.14,
  },
]

export const NAV = [
  { key: "QUERY", icon: "skull" },
  { key: "GOONS", icon: "skulls" },
  { key: "PAPERS", icon: "scroll" },
  { key: "TRACES", icon: "target" },
  { key: "STATES", icon: "compass" },
  { key: "VERDICT", icon: "skull-crown" },
] as const
