import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Check, Copy, ShieldCheck, Terminal } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { HERO_SCENARIOS } from "../data/actshieldData";

interface HeroSectionProps {
  onOpenReplay: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReplay }) => {
  const initialScenarioIdx = (() => {
    if (typeof window === "undefined") return 0;
    const wanted = new URLSearchParams(window.location.search).get("scenario");
    const found = HERO_SCENARIOS.findIndex((s) => s.id === wanted);
    return found >= 0 ? found : 0;
  })();

  const [activeIdx, setActiveIdx] = useState<number>(initialScenarioIdx);
  const [paused, setPaused] = useState<boolean>(false);
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);

  const stageBodyRef = useRef<HTMLDivElement | null>(null);
  const cutoutImgRef = useRef<HTMLImageElement | null>(null);
  const progressRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const active = HERO_SCENARIOS[activeIdx];

  // Animate stage content & 3D cutout whenever scenario switches
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    if (stageBodyRef.current) {
      const items = stageBodyRef.current.querySelectorAll("[data-stage-beat]");
      gsap.fromTo(
        items,
        { y: 10, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.36,
          stagger: 0.045,
          ease: "power3.out",
          overwrite: true,
        }
      );
    }

    if (cutoutImgRef.current) {
      gsap.fromTo(
        cutoutImgRef.current,
        { scale: 0.9, rotate: -4, autoAlpha: 0.5 },
        { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out", overwrite: true }
      );
    }
  }, [activeIdx]);

  // Self-playing 3.8s loop with scaleX progress bar & pause-on-hover/click
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFreeze = new URLSearchParams(window.location.search).has("t");
    const hasPinnedScenario = new URLSearchParams(window.location.search).has("scenario");

    progressRefs.current.forEach((bar, i) => {
      if (bar && i !== activeIdx) {
        gsap.set(bar, { scaleX: 0 });
      }
    });

    if (reduceMotion || paused || hasFreeze || hasPinnedScenario) {
      const currentBar = progressRefs.current[activeIdx];
      if (currentBar) gsap.set(currentBar, { scaleX: 1 });
      return;
    }

    const bar = progressRefs.current[activeIdx];
    if (!bar) return;

    const tween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 3.8,
        ease: "none",
        onComplete: () => {
          setActiveIdx((prev) => (prev + 1) % HERO_SCENARIOS.length);
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeIdx, paused]);

  const handleCopyQuickInstall = () => {
    navigator.clipboard?.writeText("pip install actshield[all]");
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <>
      {/* 00. Floating Chalk Pill Navbar */}
      <header className="bnav-wrap">
        <nav className="bnav" aria-label="Primary navigation">
          <a href="#top" className="bnav-brand">
            <BrandMark size={30} variant="on-light" />
            <span className="bnav-wordmark-group">
              <span>ACTSHIELD</span>
              <span className="bnav-version-chip bnav-hide-sm">v0.9.3</span>
            </span>
          </a>

          <div className="bnav-links">
            <a href="#signals" className="bnav-link">
              Signals
            </a>
            <a href="#control-plane" className="bnav-link">
              Control plane
            </a>
            <a href="#threats" className="bnav-link">
              6 Threats
            </a>
            <a href="#architecture" className="bnav-link">
              Architecture
            </a>
            <a href="#faq" className="bnav-link">
              FAQ
            </a>
          </div>

          <div className="bnav-actions">
            <a
              href="https://github.com/Tarunvoff/ACT-SHIELD"
              target="_blank"
              rel="noreferrer"
              className="bnav-link bnav-hide-sm"
            >
              GitHub ↗
            </a>
            <a
              href="#install"
              className="btn btn-ink"
              data-magnetic="0.16"
              data-cursor-label="Install"
            >
              Install SDK
            </a>
          </div>
        </nav>
      </header>

      {/* 01. Hero Island (#f05a16 Signal Orange) */}
      <section
        id="top"
        className="island island-orange hero-island"
        data-mouse-parallax
      >
        <div className="hero-copy">
          <div className="hero-eyebrow" data-hero-eyebrow>
            <span className="hero-eyebrow-dot" />
            <span>v0.9.3 · Zero-Trust AI Reference Monitor · Apache-2.0</span>
          </div>

          <h1 className="shout shout-hero" aria-label="LLMs reason. Deterministic code enforces.">
            <span className="motion-line-mask">
              <span className="motion-line" data-hero-line>
                LLMS REASON.
              </span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line" data-hero-line>
                DETERMINISTIC
              </span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line" data-hero-line style={{ color: "var(--chalk)" }}>
                CODE ENFORCES.
              </span>
            </span>
          </h1>

          <p className="lede" data-hero-item>
            ActShield wraps autonomous and multi-agent fleets in a non-bypassable runtime boundary—enforcing
            monotonic capability delegation, context taint barriers, MCP schema checks, and causal forensics in under 2 ms.
          </p>

          <div className="hero-cta-cluster" data-hero-item>
            <a
              href="#install"
              className="btn btn-ink btn-lg"
              data-magnetic="0.18"
              data-cursor-label="Quickstart"
            >
              Start in 3 lines
            </a>
            <button
              type="button"
              onClick={onOpenReplay}
              className="btn btn-ghost btn-lg"
              data-magnetic="0.14"
            >
              <span>Inspect live trace</span>
              <ArrowUpRight size={19} strokeWidth={2.2} />
            </button>
          </div>

          <button
            type="button"
            className="hero-prompt-btn"
            onClick={handleCopyQuickInstall}
            data-hero-item
          >
            <Terminal size={15} strokeWidth={2.2} />
            <span>pip install actshield[all]</span>
            {copiedCmd ? <Check size={15} strokeWidth={2.4} /> : <Copy size={15} strokeWidth={2.2} />}
            <span style={{ opacity: 0.72 }}>{copiedCmd ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Right Column: Live Runtime Interceptor Stage + Overlapping 3D Cutout */}
        <div
          className="hero-stage-wrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-window" data-hero-window>
            <div className="hero-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="window-url">
                <span>{active.endpointUrl}</span>
                <ShieldCheck size={14} strokeWidth={2.2} />
              </div>
              <span
                className="tabular"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {active.latencyMs}
              </span>
            </div>

            <div className="window-body" ref={stageBodyRef}>
              <div
                data-stage-beat
                className={`intercept-callout ${active.verdict === "ALLOW" ? "is-allow" : ""}`}
              >
                <span className="intercept-badge">{active.calloutTitle}</span>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.77rem",
                    fontWeight: 700,
                    marginTop: "4px",
                  }}
                >
                  {active.toolSink}
                </div>
              </div>

              <div className="stage-grid-row" data-stage-beat>
                <div className="stage-kv">
                  <div className="stage-kv-label">Caller & Delegation Token</div>
                  <div className="stage-kv-val">{active.agentId}</div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: "var(--ink-muted)",
                      marginTop: 2,
                    }}
                  >
                    {active.delegationScope}
                  </div>
                </div>

                <div className="stage-kv">
                  <div className="stage-kv-label">Context Provenance & Taint</div>
                  <div className="stage-kv-val">{active.provenance}</div>
                  <div
                    style={{
                      display: "inline-block",
                      marginTop: 4,
                      padding: "2px 7px",
                      borderRadius: 5,
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      background:
                        active.taintState === "TAINTED"
                          ? "rgba(240, 90, 22, 0.16)"
                          : "rgba(31, 138, 59, 0.15)",
                      color: active.taintState === "TAINTED" ? "#b83c04" : "#15682b",
                    }}
                  >
                    {active.taintState}
                  </div>
                </div>
              </div>

              <div className="stage-code-line" data-stage-beat>
                {active.payloadSnippet}
              </div>

              <div className="verdict-banner" data-stage-beat>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "rgba(255,253,248,0.68)",
                    }}
                  >
                    {active.advisoryScore}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      marginTop: 2,
                    }}
                  >
                    {active.ruleTriggered}
                  </div>
                </div>

                <span className={`verdict-pill ${active.verdictClass}`}>
                  {active.verdict}
                </span>
              </div>
            </div>
          </div>

          {/* Overlapping RGBA 3D Sentinel Hardware Cutout */}
          <img
            ref={cutoutImgRef}
            src={active.visual}
            alt="Runtime security hardware module"
            className="hero-cutout-float"
            data-hero-cutout
            data-mouse-depth="0.038"
          />

          {/* Interactive Scenario Pills with Live Progress Indicator */}
          <div className="scenario-switcher" role="tablist" aria-label="Runtime interception scenarios">
            {HERO_SCENARIOS.map((sc, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`scenario-pill ${isSelected ? "is-active" : ""}`}
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                >
                  <img src={sc.visual} alt="" className="scenario-pill-thumb" />
                  <span>{sc.pillLabel}</span>
                  <span
                    className="scenario-pill-progress"
                    ref={(el) => {
                      progressRefs.current[idx] = el;
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
