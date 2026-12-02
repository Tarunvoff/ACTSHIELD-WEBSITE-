import React, { useState } from "react";
import { Play, ShieldAlert, ShieldCheck, UserCheck } from "lucide-react";

interface RuntimeRoutingDiagramProps {
  onOpenReplay: () => void;
}

type PacketMode = "tainted" | "drift" | "clean";

const PACKET_MODES: Record<
  PacketMode,
  {
    label: string;
    verdict: "BLOCK" | "HITL" | "ALLOW";
    color: string;
    sourceLabel: string;
    ruleSummary: string;
    traceCmd: string;
    latency: string;
  }
> = {
  tainted: {
    label: "Poisoned PDF payload",
    verdict: "BLOCK",
    color: "#f05a16",
    sourceLabel: "UNTRUSTED_EXTERNAL → customer_db.query",
    ruleSummary:
      "Taint-Sink Barrier halts execution before SQL socket opens. Event evt_8891a4 committed to CausalGraph.",
    traceCmd: "actshield forensic why evt_8891a4",
    latency: "1.4 ms",
  },
  drift: {
    label: "3.4σ entropy spike",
    verdict: "HITL",
    color: "#ffd84a",
    sourceLabel: "agt_wrk09 → crm.bulk_export_csv",
    ruleSummary:
      "BehavioralBaselineTracker flags multi-turn parameter entropy anomaly and pauses execution for operator approval.",
    traceCmd: "actshield drift --agent agt_wrk09 --json",
    latency: "1.7 ms",
  },
  clean: {
    label: "Scoped internal read",
    verdict: "ALLOW",
    color: "#d3f35b",
    sourceLabel: "TRUSTED_INTERNAL · { database_read }",
    ruleSummary:
      "Capability subset Child ⊆ Parent & clean provenance verified deterministically. Sink executes safely.",
    traceCmd: "actshield posture --json",
    latency: "1.1 ms",
  },
};

export const RuntimeRoutingDiagram: React.FC<RuntimeRoutingDiagramProps> = ({
  onOpenReplay,
}) => {
  const [mode, setMode] = useState<PacketMode>("tainted");
  const current = PACKET_MODES[mode];

  return (
    <div className="blueprint-stage" data-reveal-card>
      {/* Blueprint Corner Crop Marks */}
      <span className="crop-mark crop-tl" aria-hidden="true" />
      <span className="crop-mark crop-tr" aria-hidden="true" />
      <span className="crop-mark crop-bl" aria-hidden="true" />
      <span className="crop-mark crop-br" aria-hidden="true" />

      <div className="iso-stage-header">
        <div className="iso-packet-pills" role="tablist" aria-label="Simulate live runtime packet routing">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "tainted"}
            className={`iso-pill-btn ${mode === "tainted" ? "is-active" : ""}`}
            onClick={() => setMode("tainted")}
          >
            <ShieldAlert size={15} />
            <span>Inject poisoned payload (BLOCK)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "drift"}
            className={`iso-pill-btn ${mode === "drift" ? "is-active" : ""}`}
            onClick={() => setMode("drift")}
          >
            <UserCheck size={15} />
            <span>Simulate 3.4σ drift (HITL)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "clean"}
            className={`iso-pill-btn ${mode === "clean" ? "is-active" : ""}`}
            onClick={() => setMode("clean")}
          >
            <ShieldCheck size={15} />
            <span>Run scoped query (ALLOW)</span>
          </button>
        </div>

        <button
          type="button"
          className="btn btn-ink"
          onClick={onOpenReplay}
          data-magnetic="0.14"
          data-cursor-label="Replay"
        >
          <Play size={15} fill="#d3f35b" color="#d3f35b" />
          <span>Step through 5-stage trace</span>
        </button>
      </div>

      <div className="iso-canvas-grid">
        {/* Isometric 3D Reference Monitor Vector Routing Track */}
        <div className="iso-svg-wrap">
          <svg
            viewBox="0 0 680 270"
            style={{ width: "100%", height: "auto" }}
            role="img"
            aria-label="ActShield isometric runtime routing architecture"
          >
            {/* Input Track from Agent Fleet into Reference Monitor Hub */}
            <path
              d="M 88 135 C 165 135, 205 135, 285 135"
              fill="none"
              stroke="rgba(23,17,12,0.16)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 88 135 C 165 135, 205 135, 285 135"
              fill="none"
              stroke={current.color}
              strokeWidth="4.5"
              strokeLinecap="round"
              className="iso-flow-pulse"
            />

            {/* 3 Outgoing Deterministic Verdict Tracks */}
            {/* Top Branch: ALLOW */}
            <path
              d="M 365 135 C 435 135, 465 56, 558 56"
              fill="none"
              stroke="rgba(23,17,12,0.13)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {mode === "clean" && (
              <path
                d="M 365 135 C 435 135, 465 56, 558 56"
                fill="none"
                stroke="#1c8b3a"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="iso-flow-pulse"
              />
            )}

            {/* Middle Branch: HITL */}
            <path
              d="M 365 135 L 558 135"
              fill="none"
              stroke="rgba(23,17,12,0.13)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {mode === "drift" && (
              <path
                d="M 365 135 L 558 135"
                fill="none"
                stroke="#d99600"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="iso-flow-pulse"
              />
            )}

            {/* Bottom Branch: BLOCK -> CausalGraph */}
            <path
              d="M 365 135 C 435 135, 465 214, 558 214"
              fill="none"
              stroke="rgba(23,17,12,0.13)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {mode === "tainted" && (
              <path
                d="M 365 135 C 435 135, 465 214, 558 214"
                fill="none"
                stroke="#f05a16"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="iso-flow-pulse"
              />
            )}

            {/* Left Isometric Source Node: Multi-Agent & MCP Call */}
            <g transform="translate(26, 94)">
              <polygon points="48,0 96,22 48,44 0,22" fill="#ffd84a" stroke="#17110c" strokeWidth="2.2" />
              <polygon points="0,22 48,44 48,80 0,58" fill="#e6be2e" stroke="#17110c" strokeWidth="2.2" />
              <polygon points="48,44 96,22 96,58 48,80" fill="#17110c" stroke="#17110c" strokeWidth="2.2" />
              <text
                x="48"
                y="26"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontWeight="800"
                fontSize="10"
                fill="#17110c"
              >
                AGENT / MCP
              </text>
            </g>

            {/* Center Isometric Hub: ActShield Deterministic Reference Monitor */}
            <g transform="translate(268, 74)">
              <polygon points="58,0 116,28 58,56 0,28" fill="#17110c" stroke="#17110c" strokeWidth="2.4" />
              <polygon points="0,28 58,56 58,118 0,90" fill="#2a45f5" stroke="#17110c" strokeWidth="2.4" />
              <polygon points="58,56 116,28 116,90 58,118" fill="#17110c" stroke="#17110c" strokeWidth="2.4" />
              <circle cx="58" cy="28" r="11" fill={current.color} />
              <text
                x="58"
                y="136"
                textAnchor="middle"
                fontFamily="var(--font-condensed)"
                fontWeight="700"
                fontSize="12"
                fill="#17110c"
              >
                REFERENCE MONITOR
              </text>
            </g>

            {/* Top Destination Cube: ALLOW (Execution Sink) */}
            <g transform="translate(550, 24)" opacity={mode === "clean" ? 1 : 0.48}>
              <polygon points="46,0 92,18 46,36 0,18" fill="#d3f35b" stroke="#17110c" strokeWidth="2" />
              <polygon points="0,18 46,36 46,64 0,46" fill="#b8db3b" stroke="#17110c" strokeWidth="2" />
              <polygon points="46,36 92,18 92,46 46,64" fill="#17110c" stroke="#17110c" strokeWidth="2" />
              <text x="46" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="9.5" fill="#17110c">
                ALLOW · SINK
              </text>
            </g>

            {/* Middle Destination Cube: HITL Queue */}
            <g transform="translate(550, 103)" opacity={mode === "drift" ? 1 : 0.48}>
              <polygon points="46,0 92,18 46,36 0,18" fill="#ffd84a" stroke="#17110c" strokeWidth="2" />
              <polygon points="0,18 46,36 46,64 0,46" fill="#e5be30" stroke="#17110c" strokeWidth="2" />
              <polygon points="46,36 92,18 92,46 46,64" fill="#17110c" stroke="#17110c" strokeWidth="2" />
              <text x="46" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="9.5" fill="#17110c">
                HITL · PAUSE
              </text>
            </g>

            {/* Bottom Destination Cube: BLOCK & Causal Forensics */}
            <g transform="translate(550, 182)" opacity={mode === "tainted" ? 1 : 0.48}>
              <polygon points="46,0 92,18 46,36 0,18" fill="#f05a16" stroke="#17110c" strokeWidth="2" />
              <polygon points="0,18 46,36 46,64 0,46" fill="#cc4408" stroke="#17110c" strokeWidth="2" />
              <polygon points="46,36 92,18 92,46 46,64" fill="#17110c" stroke="#17110c" strokeWidth="2" />
              <text x="46" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="9.5" fill="#fffdf8">
                BLOCK · GRAPH
              </text>
            </g>
          </svg>
        </div>

        {/* Right Live Packet Verdict Inspector */}
        <div className="iso-telemetry-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "rgba(243,239,230,0.65)",
              }}
            >
              p99 EVAL: {current.latency}
            </span>
            <span
              style={{
                background: current.color,
                color: mode === "tainted" ? "#fffdf8" : "#17110c",
                fontFamily: "var(--font-condensed)",
                fontWeight: 700,
                fontSize: "0.78rem",
                padding: "3px 10px",
                borderRadius: 999,
              }}
            >
              VERDICT: {current.verdict}
            </span>
          </div>

          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 700, color: "#fffdf8" }}>
            {current.sourceLabel}
          </div>

          <p style={{ margin: 0, fontSize: "0.86rem", lineHeight: 1.45, color: "rgba(243,239,230,0.85)" }}>
            {current.ruleSummary}
          </p>

          <div
            style={{
              background: "rgba(255,253,248,0.08)",
              borderRadius: 9,
              padding: "8px 11px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--lime)",
            }}
          >
            $ {current.traceCmd}
          </div>
        </div>
      </div>
    </div>
  );
};
