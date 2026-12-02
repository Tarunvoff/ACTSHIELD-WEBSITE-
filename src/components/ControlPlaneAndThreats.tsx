import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy, Radio, Shield, Sparkles } from "lucide-react";
import {
  CONTROL_PLANE_ROUTES,
  POSTURE_DIMENSIONS,
  STICKY_SHOWCASES,
  THREAT_CARDS,
} from "../data/actshieldData";

type ControlTabId = "posture" | "delegation" | "forensics" | "incidents";

const DIFF_BY_TAB: Record<
  ControlTabId,
  {
    file: string;
    delta: string;
    removed: string;
    added: string;
    sse: string;
  }
> = {
  posture: {
    file: "actshield://posture/gate.yaml",
    delta: "+6 dims · 0 leaks",
    removed: "- allow_unverified_mcp_tools: true",
    added: "+ strict_mode: true · min_posture: 85.0",
    sse: 'event: posture_snapshot\ndata: {"score": 99.2, "grade": "A"}',
  },
  delegation: {
    file: "actshield://delegation/token.py",
    delta: "Child ⊆ Parent",
    removed: "- grant_capabilities(billing_write)",
    added: "+ assert child_caps.issubset(parent_caps)",
    sse: 'event: escalation_blocked\ndata: {"agent": "agt_rogue04", "verdict": "REVOKE"}',
  },
  forensics: {
    file: "actshield://forensics/evt_8891a4",
    delta: "5 stages linked",
    removed: "- execute_sql('DROP TABLE customers')",
    added: "+ interceptor.halt(reason='TaintedSinkAccess')",
    sse: 'event: causal_commit\ndata: {"trace": "trc_99021b", "db_rows": 0}',
  },
  incidents: {
    file: "actshield://incidents/inc_409",
    delta: "Stage 4/7 Contained",
    removed: "- status: UNMONITORED_DRIFT",
    added: "+ response_engine.quarantine('agt_mcp03')",
    sse: 'event: siem_export\ndata: {"eval_corpus": "50/50 passed"}',
  },
};

export const ControlPlaneAndThreats: React.FC = () => {
  const [cpTab, setCpTab] = useState<ControlTabId>("posture");
  const [copiedMono, setCopiedMono] = useState<string | null>(null);
  const cpPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !cpPanelRef.current) return;

    gsap.fromTo(
      cpPanelRef.current,
      { y: 6, autoAlpha: 0.35 },
      { y: 0, autoAlpha: 1, duration: 0.2, ease: "power2.out", overwrite: true }
    );
  }, [cpTab]);

  const copyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedMono(cmd);
    window.setTimeout(() => setCopiedMono(null), 1600);
  };

  const activeDiff = DIFF_BY_TAB[cpTab];

  return (
    <>
      {/* 06. Acid-Lime Embedded Control Plane Island (#d3f35b) — 3-Pane IDE + Policy Diff + Tilted SecOps Toast */}
      <section id="control-plane" className="island island-lime control-island" data-reveal-card>
        <div className="control-copy">
          <span className="tag tag-ink">actshield serve --port 8000</span>
          <h2 className="shout shout-lg" data-motion-lines>
            <span className="motion-line-mask">
              <span className="motion-line">EMBEDDED</span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line">CONTROL</span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line">PLANE</span>
            </span>
          </h2>
          <p className="lede">
            A pre-compiled standalone Next.js workspace ships directly inside the Python wheel—serving
            <strong> 25+ operational views</strong>, FastAPI <code>/api/v1/*</code> endpoints, Swagger{" "}
            <code>/docs</code>, and live Server-Sent Events at <code>/api/v1/events/stream</code>.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <span className="tag">UI → :8000/</span>
            <span className="tag">Swagger → :8000/docs</span>
            <span className="tag">SSE → /api/v1/events/stream</span>
          </div>
        </div>

        <div className="cp-ide-shell">
          {/* 3-Pane Workspace Window */}
          <div className="cp-dashboard-frame">
            <div className="cp-topbar">
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Shield size={16} color="#d3f35b" />
                <span
                  style={{
                    fontFamily: "var(--font-condensed)",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  ACTSHIELD WORKSPACE · 127.0.0.1:8000
                </span>
              </div>
              <div
                className="tabular"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.73rem",
                  color: "var(--lime)",
                }}
              >
                <Radio size={13} />
                <span>SSE LIVE · GRADE A (99.2/100)</span>
              </div>
            </div>

            <div className="cp-3pane">
              {/* Pane 1: Workspace Sidebar Rail */}
              <div className="cp-sidebar-rail" role="tablist" aria-label="Control Plane workspace views">
                <div className="cp-rail-group-label">Views (25+)</div>
                {(
                  [
                    ["posture", "Posture (6-Dim)", "99.2"],
                    ["delegation", "Delegations", "4"],
                    ["forensics", "Causal Trace", "5"],
                    ["incidents", "Red-Team & SOC", "50"],
                  ] as const
                ).map(([id, label, count]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={cpTab === id}
                    className={`cp-rail-item ${cpTab === id ? "is-active" : ""}`}
                    onClick={() => setCpTab(id)}
                  >
                    <span>{label}</span>
                    <span
                      className="tabular"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.66rem",
                        opacity: 0.78,
                      }}
                    >
                      {count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Pane 2: Active Telemetry Stage */}
              <div className="cp-body" ref={cpPanelRef}>
                {cpTab === "posture" && (
                  <div className="posture-grid">
                    {POSTURE_DIMENSIONS.map((dim) => (
                      <div key={dim.name} className="posture-card">
                        <div
                          style={{
                            fontFamily: "var(--font-condensed)",
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {dim.name}
                        </div>
                        <div className="posture-score-num tabular" style={{ marginTop: 4 }}>
                          {dim.score}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.66rem",
                            marginTop: 4,
                            color: "var(--ink)",
                          }}
                        >
                          {dim.status}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {cpTab === "delegation" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {[
                      {
                        node: "agt_orch01 (orchestrator)",
                        caps: "{ delegate, read_docs, database_read }",
                        state: "ROOT",
                        ok: true,
                      },
                      {
                        node: "↳ agt_res02 (researcher-001)",
                        caps: "{ read_docs } ⊆ Parent",
                        state: "SCOPED",
                        ok: true,
                      },
                      {
                        node: "↳ agt_mcp03 (mcp-connector)",
                        caps: "{ fetch_ticket } · MCP_EXTERNAL",
                        state: "TAINTED",
                        ok: true,
                      },
                      {
                        node: "↳ agt_rogue04 (probe)",
                        caps: "{ billing_write } ⊈ Parent",
                        state: "REVOKED",
                        ok: false,
                      },
                    ].map((row) => (
                      <div
                        key={row.node}
                        style={{
                          background: "var(--bone)",
                          borderRadius: 10,
                          padding: "9px 12px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700 }}>
                            {row.node}
                          </div>
                          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", opacity: 0.74 }}>
                            {row.caps}
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--font-condensed)",
                            fontWeight: 700,
                            fontSize: "0.72rem",
                            padding: "3px 8px",
                            borderRadius: 999,
                            background: row.ok ? "var(--ink)" : "var(--orange)",
                            color: "var(--chalk)",
                            flexShrink: 0,
                          }}
                        >
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {cpTab === "forensics" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {[
                      ["1. INTENDED", "Task tsk_quarterly_report summarize filings"],
                      ["2. REQUESTED", "customer_db.query('DROP TABLE customers')"],
                      ["3. ALLOWED?", "Rejected: Tainted Sink + Missing Capability"],
                      ["4. ATTEMPTED", "Halted at @guard.protect before DB socket"],
                      ["5. EXECUTED", "0 rows touched · evt_8891a4 archived"],
                    ].map(([stage, desc]) => (
                      <div
                        key={stage}
                        style={{
                          background: "var(--bone)",
                          padding: "8px 11px",
                          borderRadius: 9,
                          fontSize: "0.78rem",
                        }}
                      >
                        <strong style={{ fontFamily: "var(--font-mono)", fontSize: "0.71rem" }}>
                          {stage}:
                        </strong>{" "}
                        {desc}
                      </div>
                    ))}
                  </div>
                )}

                {cpTab === "incidents" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {[
                        "1. DETECTED",
                        "2. TRIAGED",
                        "3. INVESTIGATING",
                        "4. CONTAINED",
                        "5. REMEDIATED",
                        "6. VALIDATED",
                        "7. CLOSED",
                      ].map((st, idx) => (
                        <span
                          key={st}
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.67rem",
                            fontWeight: 700,
                            padding: "4px 8px",
                            borderRadius: 6,
                            background: idx === 3 ? "var(--orange)" : "var(--bone)",
                            color: idx === 3 ? "var(--chalk)" : "var(--ink)",
                          }}
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                    <div
                      style={{
                        background: "var(--bone)",
                        borderRadius: 10,
                        padding: 11,
                        fontSize: "0.8rem",
                        lineHeight: 1.42,
                      }}
                    >
                      <strong>Adaptive Offensive Corpus:</strong> 50 benchmark evaluations (
                      <code>eval_01</code>–<code>eval_50</code>), 7 attack strategies, automated STRIDE
                      threat modeling, and SIEM audit persistence.
                    </div>
                  </div>
                )}
              </div>

              {/* Pane 3: Live Policy Diff & SSE Terminal Split */}
              <div className="cp-diff-pane">
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 6,
                      color: "rgba(243,239,230,0.62)",
                      fontSize: "0.66rem",
                    }}
                  >
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {activeDiff.file}
                    </span>
                    <span style={{ color: "var(--lime)", flexShrink: 0 }}>{activeDiff.delta}</span>
                  </div>

                  <div className="diff-line-del">{activeDiff.removed}</div>
                  <div className="diff-line-add">{activeDiff.added}</div>
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,253,248,0.12)",
                    paddingTop: 10,
                    color: "rgba(243,239,230,0.78)",
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.45,
                  }}
                >
                  <div style={{ color: "var(--sun)", fontWeight: 700, marginBottom: 3 }}>
                    GET /api/v1/events/stream
                  </div>
                  {activeDiff.sse}
                </div>
              </div>
            </div>

            {/* All 25+ Bundled Control Plane Routes */}
            <div className="cp-routes-marquee" aria-label="25 embedded Control Plane routes">
              {CONTROL_PLANE_ROUTES.map((route) => (
                <span key={route} className="cp-route-chip">
                  {route}
                </span>
              ))}
            </div>
          </div>

          {/* Tilted Floating SecOps Notification Card Overlapping Frame */}
          <div className="tilted-secops-toast" aria-label="Live incident alert preview">
            <span className="secops-hash-badge">#</span>
            <div style={{ fontSize: "0.81rem", lineHeight: 1.35 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <strong style={{ fontFamily: "var(--font-condensed)", fontSize: "0.88rem" }}>
                  #secops-runtime-alerts
                </strong>
                <span className="tabular" style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", opacity: 0.6 }}>
                  1.4 ms ago
                </span>
              </div>
              <div style={{ marginTop: 2, color: "rgba(23,17,12,0.84)" }}>
                Blocked tainted <code>customer_db.query</code> from <code>agt_res02</code> — zero production rows touched.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. 6-Threat Landscape Fan Strip (#f3efe6 Bone Canvas) */}
      <section id="threats" className="threats-section">
        <div className="threats-header">
          <h2 className="shout shout-lg" data-motion-lines>
            <span className="motion-line-mask">
              <span className="motion-line">SIX MULTI-AGENT THREATS,</span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line">COUNTERED BY DESIGN.</span>
            </span>
          </h2>

          <span className="tag tag-ink">
            <Sparkles size={15} />
            <span>Deterministic runtime countermeasures</span>
          </span>
        </div>

        <div className="threat-fan">
          {THREAT_CARDS.map((card) => (
            <article
              key={card.num}
              className={`threat-card ${card.colorClass}`}
              style={card.textColor ? { color: card.textColor } : undefined}
              data-reveal-card
            >
              <div>
                <div className="threat-card-num tabular">{card.num}</div>
                <h3 className="threat-card-title">{card.title}</h3>
              </div>

              <div className="threat-card-visual">
                <img src={card.visual} alt={card.title} loading="lazy" />
              </div>

              <div className="threat-facts-drawer">
                <div className="threat-facts-kicker">{card.kicker}</div>
                <p className="threat-facts-text">{card.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 08. 4 Sticky Stacking Deep-Dive Architecture Showcases */}
      <section id="architecture" className="sticky-stack-wrap">
        {STICKY_SHOWCASES.map((showcase, idx) => (
          <article
            key={showcase.id}
            data-sticky-card
            style={{ "--card-index": idx } as React.CSSProperties}
            className={`island case-island ${showcase.colorClass}`}
          >
            <div className="case-left">
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <span
                  className="tag"
                  style={{
                    alignSelf: "flex-start",
                    background: "rgba(23,17,12,0.14)",
                    color: "currentColor",
                  }}
                >
                  LAYER 0{idx + 1} · RUNTIME ARCHITECTURE
                </span>
                <h2 className="shout shout-md">{showcase.title}</h2>
                <p className="lede" style={{ opacity: 0.92 }}>
                  {showcase.lead}
                </p>
              </div>

              <div className="case-kpi-block">
                <div className="case-delta tabular">{showcase.kpi}</div>
                <div className="case-delta-caption">{showcase.kpiCaption}</div>
              </div>
            </div>

            <div className="case-right">
              {showcase.cards.map((item) => (
                <div key={item.chip} className="case-variant-card">
                  <div className="case-variant-head">
                    <span className="case-variant-chip">{item.chip}</span>
                    <span className={`verdict-pill ${item.statusTone}`}>{item.status}</span>
                  </div>

                  <div style={{ fontWeight: 700, fontSize: "1.02rem", lineHeight: 1.25 }}>
                    {item.heading}
                  </div>
                  <div style={{ fontSize: "0.88rem", color: "var(--ink-muted)", lineHeight: 1.4 }}>
                    {item.detail}
                  </div>

                  <div
                    style={{
                      marginTop: 4,
                      background: "var(--ink)",
                      color: "var(--bone)",
                      borderRadius: 10,
                      padding: "9px 12px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.74rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                    }}
                  >
                    <code style={{ flex: 1, minWidth: 0, overflowX: "auto", whiteSpace: "nowrap" }}>
                      {item.mono}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyCommand(item.mono)}
                      aria-label="Copy snippet"
                      style={{
                        background: "rgba(255,253,248,0.12)",
                        border: 0,
                        color: "var(--lime)",
                        borderRadius: 6,
                        padding: "5px 8px",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        flexShrink: 0,
                        fontFamily: "var(--font-condensed)",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                      }}
                    >
                      {copiedMono === item.mono ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedMono === item.mono ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
};
