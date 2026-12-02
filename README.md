# ActShield — Product Landing Page

Official marketing and interactive architecture showcase for **ActShield** (`agentguard`), the open-source Deterministic AI Security Control Plane and Zero-Trust Reference Monitor for autonomous and multi-agent AI ecosystems.

## Highlights

- **Interactive Runtime Interceptor Stage:** Self-playing and user-controllable simulation of Taint-Sink Barriers, Monotonic Delegation (`Child ⊆ Parent`), MCP Schema Validation, and Authorized Execution.
- **Telemetry & Provenance Inspector:** Inspect cryptographic agent identities, taint propagation hops, APIRIS risk scores, and statistical Z-score drift across multi-agent roles.
- **Embedded Control Plane Preview:** Interactive walkthrough of the bundled Next.js + FastAPI Control Plane (`actshield serve --port 8000`), covering the 6-dimension posture scorecard, delegation graph, 5-stage causal forensics, 7-stage incident lifecycle, and 25+ operational views.
- **Motion System:** Built with GSAP (`ScrollTrigger`) and `Lenis` smooth scrolling on a single synchronized ticker loop, with full `prefers-reduced-motion` accessibility support.

## Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to Vercel

Import this repository into Vercel and use these project settings:

- **Framework Preset:** Vite
- **Root Directory:** `./`
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Vite's Node.js requirement is declared in `package.json`. This landing page is a static frontend and does not require environment variables or serverless functions. Vercel can detect the Vite build automatically; no `vercel.json` is needed.

## Deterministic Visual QA Parameters

- `?t=1.2` — Freezes the hero entrance timeline at `1.2s` for frame-accurate inspection.
- `?scenario=escalation` — Pins a specific hero interception scenario (`injection`, `escalation`, `mcp`, `authorized`).
- `?modal=replay` — Opens the 5-stage Causal Trace Replay walkthrough modal immediately.

## License

Apache-2.0
