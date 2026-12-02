import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Activity,
  Check,
  Copy,
  Cpu,
  Database,
  Fingerprint,
  Gauge,
  Gavel,
  GitBranch,
  KeyRound,
  Link2,
  ShieldAlert,
} from "lucide-react";
import {
  AGENT_PROFILES,
  AI_PROVIDER_BADGES,
  CLIMB_BARS,
  INSTALL_TABS,
} from "../data/actshieldData";
import type { SignalRow } from "../data/actshieldData";
import { RuntimeRoutingDiagram } from "./RuntimeRoutingDiagram";

interface SignalsAndInstallProps {
  onOpenReplay: () => void;
}

const ECOSYSTEM_TOKEN_TILES = [
  { name: "LangChain", token: "adapter/framework/langchain", hook: "ToolInterceptor" },
  { name: "CrewAI", token: "adapter/framework/crewai", hook: "DelegationToken" },
  { name: "AutoGen", token: "adapter/framework/autogen", hook: "Multi-agent hop" },
  { name: "LlamaIndex", token: "adapter/framework/llamaindex", hook: "RAG taint guard" },
  { name: "Semantic Kernel", token: "adapter/framework/sk", hook: "Plugin boundary" },
  { name: "MCP Servers", token: "gateway/protocol/mcp-jsonrpc", hook: "Schema sanitizer" },
  { name: "FastAPI + SSE", token: "server/runtime/fastapi-sse", hook: "/api/v1/events" },
  { name: "agentguard CLI", token: "cli/namespace/as-guard", hook: "25+ --json cmds" },
];

const renderSignalIcon = (icon: SignalRow["icon"]) => {
  const props = { size: 16, strokeWidth: 2.2 };
  switch (icon) {
    case "fingerprint":
      return <Fingerprint {...props} />;
    case "key":
      return <KeyRound {...props} />;
    case "link":
      return <Link2 {...props} />;
    case "shield":
      return <ShieldAlert {...props} />;
    case "database":
      return <Database {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "gauge":
      return <Gauge {...props} />;
    case "gavel":
      return <Gavel {...props} />;
    case "gitbranch":
      return <GitBranch {...props} />;
  }
};

export const SignalsAndInstallSection: React.FC<SignalsAndInstallProps> = ({ onOpenReplay }) => {
  const [selectedAgentIdx, setSelectedAgentIdx] = useState<number>(0);
  const [installTabIdx, setInstallTabIdx] = useState<number>(0);
  const [copiedSnippet, setCopiedSnippet] = useState<boolean>(false);

  const signalContainerRef = useRef<HTMLDivElement | null>(null);

  const currentProfile = AGENT_PROFILES[selectedAgentIdx];
  const currentInstall = INSTALL_TABS[installTabIdx];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !signalContainerRef.current) return;

    const chips = signalContainerRef.current.querySelectorAll(".signal-item");
    gsap.fromTo(
      chips,
      { y: 8, autoAlpha: 0.25 },
      {
        y: 0,
        autoAlpha: (_index: number, el: HTMLElement) => (el.classList.contains("is-active") ? 1 : 0.45),
        duration: 0.34,
        stagger: 0.038,
        ease: "power3.out",
        overwrite: true,
      }
    );
  }, [selectedAgentIdx]);

  const handleCopySnippet = () => {
    navigator.clipboard?.writeText(currentInstall.rawCopy);
    setCopiedSnippet(true);
    window.setTimeout(() => setCopiedSnippet(false), 1800);
  };

  return (
    <>
      {/* 02. Outcome Band + Interactive Isometric Runtime Routing Hub (#f3efe6 Bone Canvas) */}
      <section className="outcome-band">
        <div className="outcome-top">
          <h2 className="shout shout-lg tabular" data-motion-lines>
            <span className="motion-line-mask">
              <span className="motion-line">
                <span className="outcome-accent">271</span> ADVERSARIAL TESTS.
              </span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line">ZERO POLICY BYPASSES.</span>
            </span>
          </h2>

          <p className="lede" data-reveal-card>
            Prompt guardrails guess with another LLM. ActShield validates cryptographic agent identity,
            monotonic capability tokens, and context provenance in deterministic Python—falling back to{" "}
            <strong>FAIL_CLOSED</strong> whenever an external model stalls.
          </p>
        </div>

        <RuntimeRoutingDiagram onOpenReplay={onOpenReplay} />
      </section>

      {/* 03. Sun-Yellow Decision Signals Inspector (#ffd84a) */}
      <section id="signals" className="island island-sun signals-island" data-reveal-card>
        <div className="signals-top-grid">
          <div className="signals-known" ref={signalContainerRef}>
            <div>
              <span className="tag tag-ink">{currentProfile.roleTag}</span>
              <h3 className="shout shout-sm" style={{ marginTop: 10 }}>
                {currentProfile.name}: {currentProfile.headline}
              </h3>
            </div>

            <div className="signals-cols">
              <div>
                <h4 className="signals-col-title">Runtime identity & provenance</h4>
                <ul className="signal-list">
                  {currentProfile.runtimeSignals.map((sig) => (
                    <li
                      key={sig.label}
                      className={`signal-item ${sig.active ? "is-active" : ""} ${
                        sig.alert ? "is-alert" : ""
                      }`}
                    >
                      <span className="signal-icon-circle">{renderSignalIcon(sig.icon)}</span>
                      <div>
                        <div className="signal-meta-label">{sig.label}</div>
                        <div className="signal-meta-value">{sig.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="signals-col-title">Risk intelligence & policy</h4>
                <ul className="signal-list">
                  {currentProfile.intelligenceSignals.map((sig) => (
                    <li
                      key={sig.label}
                      className={`signal-item ${sig.active ? "is-active" : ""} ${
                        sig.alert ? "is-alert" : ""
                      }`}
                    >
                      <span className="signal-icon-circle">{renderSignalIcon(sig.icon)}</span>
                      <div>
                        <div className="signal-meta-label">{sig.label}</div>
                        <div className="signal-meta-value tabular">{sig.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 className="shout shout-lg" data-motion-lines>
              <span className="motion-line-mask">
                <span className="motion-line">THE SIGNALS</span>
              </span>
              <span className="motion-line-mask">
                <span className="motion-line">BEHIND EVERY</span>
              </span>
              <span className="motion-line-mask">
                <span className="motion-line">VERDICT</span>
              </span>
            </h2>
            <p className="lede">
              Click any runtime actor below to inspect how ActShield combines cryptographic delegation
              scopes, taint origin tags, APIRIS risk scores, and statistical Z-score drift before any
              execution sink runs.
            </p>
          </div>
        </div>

        {/* 4 Interactive 3D Actor Slots */}
        <div className="actor-lineup" role="tablist" aria-label="Select runtime actor profile">
          {AGENT_PROFILES.map((prof, idx) => {
            const selected = idx === selectedAgentIdx;
            return (
              <button
                key={prof.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`actor-slot ${selected ? "is-selected" : ""}`}
                onClick={() => setSelectedAgentIdx(idx)}
                data-cursor-label="Inspect"
              >
                <img src={prof.visual} alt={prof.name} />
                <div className="actor-slot-name">{prof.name}</div>
                <div className="actor-slot-role">{prof.roleTag}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 04. Dark Ink Zero-Config Install & Token-Instance Ecosystem Matrix (#17110c + #d3f35b Lime) */}
      <section id="install" className="island island-ink install-island" data-reveal-card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <h2 className="shout shout-lg" data-motion-lines>
            <span className="motion-line-mask">
              <span className="motion-line">DROP INTO ANY PYTHON</span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line">AGENT STACK IN MINUTES</span>
            </span>
          </h2>

          <div className="install-mode-tabs" role="tablist" aria-label="SDK and CLI quick commands">
            {INSTALL_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={idx === installTabIdx}
                className={`install-tab ${idx === installTabIdx ? "is-active" : ""}`}
                onClick={() => setInstallTabIdx(idx)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="snippet-bar">
          <pre>
            <span>{currentInstall.prefix}</span>
            <span className="snippet-highlight">{currentInstall.highlight}</span>
            <span>{currentInstall.suffix}</span>
          </pre>

          <button
            type="button"
            className="btn btn-ink"
            onClick={handleCopySnippet}
            data-magnetic="0.16"
          >
            {copiedSnippet ? <Check size={16} strokeWidth={2.4} /> : <Copy size={16} strokeWidth={2.2} />}
            <span>{copiedSnippet ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Component-Token Ecosystem Cards (❖ adapter/*) */}
        <div className="token-instance-grid" aria-label="Supported multi-agent ecosystems">
          {ECOSYSTEM_TOKEN_TILES.map((item) => (
            <div key={item.token} className="token-instance-card">
              <div className="token-instance-head">
                <span>{item.name}</span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    padding: "2px 7px",
                    borderRadius: 999,
                    background: "rgba(211, 243, 91, 0.14)",
                    color: "var(--lime)",
                  }}
                >
                  {item.hook}
                </span>
              </div>
              <div className="token-glyph-path">
                <span className="token-diamond">❖</span>
                <span>{item.token}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05. Dual Bento Pair: Pluggable AI Secura + DO/DON'T Card (Orange) & Statistical Drift (Cobalt) */}
      <div className="pair-grid">
        <article className="island island-orange" data-reveal-card>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 className="shout shout-md">
              PLUGGABLE AI SECURA
              <br />& MCP GATEWAY
            </h2>
            <p className="lede">
              Connect OpenAI, Gemini, Anthropic, Hugging Face, or local Ollama with the 25-exemplar AI
              Secura prompt—while <strong>MCPGateway</strong> strips poisoned schemas at runtime.
            </p>
          </div>

          {/* Structured DO / DON'T Governance Invariant Card */}
          <div className="do-dont-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-condensed)", fontWeight: 700, fontSize: "0.86rem" }}>
                CORE ARCHITECTURAL INVARIANT
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  background: "var(--bone)",
                  padding: "3px 8px",
                  borderRadius: 6,
                }}
              >
                policy/deterministic-first
              </span>
            </div>

            <div className="do-dont-cols">
              <div className="do-col">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 800, color: "#1d8f3b" }}>
                  DO · ACTSHIELD
                </div>
                <div style={{ fontSize: "0.82rem", marginTop: 4, lineHeight: 1.38 }}>
                  Use AI reasoners strictly for advisory risk scores; render final authorization in deterministic Python.
                </div>
              </div>
              <div className="dont-col">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 800, color: "#c93f04" }}>
                  DON&apos;T · LLM-POLICING-LLM
                </div>
                <div style={{ fontSize: "0.82rem", marginTop: 4, lineHeight: 1.38 }}>
                  Never let a prompt-filter LLM approve SQL writes or fail open on provider timeouts.
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {AI_PROVIDER_BADGES.map((p) => (
              <span key={p} className="tag">
                {p}
              </span>
            ))}
          </div>
        </article>

        <article className="island island-cobalt" data-reveal-card>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 className="shout shout-md">
              CONTINUOUS DRIFT
              <br />& APIRIS SCORING
            </h2>
            <p className="lede" style={{ color: "rgba(255, 253, 248, 0.9)" }}>
              <strong>BehavioralBaselineTracker</strong> computes real-time Z-scores across invocation
              frequency, parameter entropy, retry spikes, and capability distance—automatically elevating
              drifting agents into HITL or quarantine.
            </p>
          </div>

          <div className="climb-chart" data-climb-chart aria-label="Continuous posture and drift detection chart">
            {CLIMB_BARS.map((bar, i) => (
              <div key={bar.tag} className="climb-col">
                <span
                  className="climb-tag tabular"
                  style={{
                    color: bar.anomaly ? "var(--pink)" : bar.best ? "var(--lime)" : "rgba(255,253,248,0.75)",
                  }}
                >
                  {bar.tag}
                </span>
                <div
                  data-climb-bar
                  className={`climb-bar ${bar.anomaly ? "is-anomaly" : ""} ${bar.best ? "is-best" : ""}`}
                  style={{ height: `${bar.height}%` }}
                  title={`Window ${i + 1}: ${bar.tag}`}
                />
              </div>
            ))}
          </div>
        </article>
      </div>
    </>
  );
};
