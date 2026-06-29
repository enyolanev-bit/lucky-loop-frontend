# Passation — Lucky Loop / Curze Oracle

## MISE À JOUR (29 juin — design only, contrat INCHANGÉ)
V0 vient de faire une passe **purement visuelle**. **Le type `Run`, `getRun()` et `app/api/run/route.ts` (logique `buildRun`) sont INCHANGÉS** — le contrat d'intégration tient à 100 %. Ce qui a bougé :

- **Nouvelle landing claire "Lab Ledger"** sur `/` (`components/landing/landing-page.tsx`) — style carnet de labo, accent ambre/ocre, data-driven depuis `getRun()`. Remplace l'ancienne landing (qui copiait un concurrent).
- **Dashboard `/oracle` re-skinné en clair** pour matcher la landing (fini le thème gothique sombre). Fait via un thème scopé **`.ledger`** dans `app/globals.css` qui remappe les tokens (`--background`, `--primary`, `--gold`, etc.) — aucun composant n'a changé de structure, juste des classes de couleur (`bg-card`, `bg-secondary`, suppression d'`oklch(...)` inline et de l'image hero gothique). Masthead renommée "LUCKY LOOP".
- **Bouton Voice de la landing branché** sur Web Speech `SpeechRecognition` (remplit le champ de requête à la voix).
- **Contenu du fixture mis à jour dans `lib/oracle-data.ts`** (verdict passé en `CONFIRMED`, effect/noise ≈ 10.7, findings honnêtes, +2 références arXiv). ⚠️ **Le type `Run` n'a PAS changé**, seulement les valeurs de la fixture. Si tu pars de ton propre `run.json`, ces valeurs seront écrasées par les vraies — c'est attendu.

**Conséquence pour toi (Claude Code)** : rien à adapter côté contrat. Continue comme prévu (option A : `feat/wire-backend-run` qui lit `run.json` réel dans `buildRun()`). Pars bien de la branche `v0/enyolanv-8331-864d50c3` (dernier commit v0) pour récupérer ces changements et éviter les conflits sur `lib/oracle-data.ts`.

---

## Contexte
Projet hackathon **Track 3** ("fix research" — agent de recherche autonome).
Deux repos :
- **`lucky-loop-frontend`** (ce repo) — l'UI, construite avec v0. Next.js (App Router) + Tailwind + TypeScript.
- **`lucky-loop`** — le backend (boucle de recherche, calcul ML), développé par Icham.

L'UI est terminée côté design et **entièrement câblée sur un seul point de contact**. Le backend n'a qu'à respecter un contrat de données ; aucune modification du front n'est nécessaire.

## Le seul point d'intégration : le type `Run`
Tout l'UI consomme un objet `Run` (défini et documenté dans `lib/oracle-data.ts`).
La spec complète + un exemple de payload JSON sont dans **`API_CONTRACT.md`**.

Deux endroits comptent :
1. **`app/api/run/route.ts`** — route Next.js (`GET` + `POST`). Aujourd'hui elle renvoie une fixture via `buildRun(query)`. **Remplacer le corps par la vraie boucle d'Icham**, en gardant la forme `Run`.
2. **`lib/oracle-data.ts` → `getRun()`** — aujourd'hui renvoie la fixture en dur. Pour passer en live, remplacer le corps par :
   ```ts
   export async function getRun(query: string): Promise<Run> {
     const res = await fetch("/api/run", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ query }),
     })
     if (!res.ok) throw new Error("run failed")
     return res.json()
   }
   ```

**Règle d'or : ne renommez aucun champ du type `Run`.** Tant que le JSON est conforme, prédictions, verdict, pipeline, papers, traces, state diffs et les vues se câblent automatiquement.

## Ce que fait déjà l'UI (à ne pas refaire)
- Nav multi-vues réelle : QUERY · PIPELINE · PAPERS · TRACES · STATES · VERDICT (chaque vue = une étape de la boucle Track 3).
- Bascule **ORACLE / LAB** : même données, deux registres de langage (gothique vs. statistique sobre pour un jury). Piloté par `lens` dans `components/oracle/oracle-provider.tsx`.
- Pipeline animé + run log live + narration vocale (sortie, `speechSynthesis`).
- Entrée vocale (voice-first) sur "Ask Curze" via Web Speech `SpeechRecognition`.
- Verdict du verifier déterministe (effect < seed noise) — le coeur du "fix research".

## Détails du contrat qui comptent
- `predictions[].probability` (0–1) → pilote la largeur des barres et l'ordre. Doivent être distinctes et idéalement sommer ~1.
- `predictions[].tag.tone` : `"top"` | `"anomaly"` | `"low"` → badge + style. Idéalement une seule `top` et une seule `anomaly`.
- `verdict.title`/`reason` (registre Oracle) ET `verdict.titleLab`/`reasonLab` (registre Lab) — fournir les deux.
- `verdict.effect` et `verdict.noise` → la ligne "effect 0.021 < seed noise 0.028".
- `steps[]` (pipeline) : chaque step a `status` (`done`/`running`/`queued`), `log[]` (lignes streamées) et `speak` (phrase de narration vocale optionnelle).

## Reste à faire (backend, Icham + Claude Code)
1. Implémenter la vraie boucle dans `app/api/run/route.ts` (littérature arXiv → predict → run sklearn multi-seeds → verifier → report).
2. Renvoyer du JSON conforme au type `Run`.
3. Optionnel : streamer le run log en temps réel (SSE/stream) plutôt qu'en one-shot.
4. Basculer `getRun()` sur `fetch("/api/run")` quand le backend est prêt.

## Lancer le front
```bash
pnpm install
pnpm dev
```
