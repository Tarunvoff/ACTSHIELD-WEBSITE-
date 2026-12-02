import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Canonical GSAP + ScrollTrigger + Lenis Motion System:
 * - Single RAF loop driving Lenis from gsap.ticker (seconds -> ms)
 * - Masked poster headline line reveals
 * - Batched island & card entrances
 * - Magnetic quickTo buttons & mouse-reactive 3D cutout layers
 * - Custom desktop cursor label follower
 * - Deterministic ?t=<seconds> freeze hook for headless visual QA
 */
export function useMotionSystem(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const params = new URLSearchParams(window.location.search);
    const freezeTime = params.get("t");

    let lenis: Lenis | null = null;
    const onTick = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (!reduceMotion && freezeTime === null) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const masterHeroTl = gsap.timeline({
        defaults: { ease: "power4.out", duration: 0.88 },
      });

      if (reduceMotion) {
        gsap.set("[data-hero-line], [data-hero-item], [data-reveal]", {
          autoAlpha: 1,
          clearProps: "transform",
        });
      } else {
        // 1. Hero Entrance Sequence (Eyebrow -> Headline Lines -> Copy/CTAs -> Stage Window -> Sentinel Cutout)
        masterHeroTl
          .fromTo(
            "[data-hero-eyebrow]",
            { y: 16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.55 }
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 108, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, stagger: 0.09, duration: 0.85 },
            "-=0.32"
          )
          .fromTo(
            "[data-hero-item]",
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.7 },
            "-=0.48"
          )
          .fromTo(
            "[data-hero-window]",
            { y: 34, scale: 0.975, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.92, ease: "power3.out" },
            "-=0.62"
          )
          .fromTo(
            "[data-hero-cutout]",
            { y: 28, scale: 0.9, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: "back.out(1.4)" },
            "-=0.5"
          );

        // Ambient subtle float on the 3D Hero cutout (Texture layer)
        if (freezeTime === null) {
          gsap.to("[data-hero-cutout]", {
            y: -8,
            rotation: 1.5,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // 2. Section Masked Line Reveals
        gsap.utils.toArray<HTMLElement>("[data-motion-lines]").forEach((heading) => {
          const lines = heading.querySelectorAll(".motion-line");
          if (!lines.length) return;
          gsap.fromTo(
            lines,
            { yPercent: 105, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.85,
              stagger: 0.085,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

        // 3. Batched Island & Card Reveals
        ScrollTrigger.batch("[data-reveal-card]", {
          start: "top 86%",
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 32, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.78,
                stagger: 0.065,
                ease: "power3.out",
                overwrite: true,
              }
            );
          },
        });

        // 4. Cobalt Climb Bars Scroll Animation
        const climbBars = gsap.utils.toArray<HTMLElement>("[data-climb-bar]");
        if (climbBars.length) {
          gsap.fromTo(
            climbBars,
            { scaleY: 0.08, autoAlpha: 0.35 },
            {
              scaleY: 1,
              autoAlpha: 1,
              duration: 0.85,
              stagger: 0.065,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "[data-climb-chart]",
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        // 5. Sticky Stacking Cards Subtle Scale Depth
        const stickyCards = gsap.utils.toArray<HTMLElement>("[data-sticky-card]");
        stickyCards.forEach((card, idx) => {
          const nextCard = stickyCards[idx + 1];
          if (!nextCard || window.innerWidth < 960) return;
          gsap.to(card, {
            scale: 0.975,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 18%",
              scrub: 0.8,
            },
          });
        });

        // Deterministic ?t=<seconds> freeze harness
        if (freezeTime !== null) {
          const sec = parseFloat(freezeTime);
          if (!Number.isNaN(sec)) {
            masterHeroTl.pause();
            masterHeroTl.seek(sec);
          }
        }
      }

      // 6. Magnetic Buttons & Mouse-Reactive Cutout Parallax (Desktop Fine Pointer Only)
      if (!reduceMotion && !coarsePointer) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const strength = Number(el.dataset.magnetic || 0.16);
          const xTo = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

          const onMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            xTo((e.clientX - rect.left - rect.width / 2) * strength);
            yTo((e.clientY - rect.top - rect.height / 2) * strength);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-mouse-parallax]").forEach((section) => {
          const layers = Array.from(section.querySelectorAll<HTMLElement>("[data-mouse-depth]")).map(
            (layer) => ({
              depth: Number(layer.dataset.mouseDepth || 0.03),
              xTo: gsap.quickTo(layer, "x", { duration: 0.75, ease: "power3.out" }),
              yTo: gsap.quickTo(layer, "y", { duration: 0.75, ease: "power3.out" }),
            })
          );

          const onMove = (e: PointerEvent) => {
            const rect = section.getBoundingClientRect();
            const dx = e.clientX - rect.left - rect.width / 2;
            const dy = e.clientY - rect.top - rect.height / 2;
            layers.forEach(({ depth, xTo, yTo }) => {
              xTo(dx * depth);
              yTo(dy * depth);
            });
          };
          const onLeave = () => {
            layers.forEach(({ xTo, yTo }) => {
              xTo(0);
              yTo(0);
            });
          };

          section.addEventListener("pointermove", onMove);
          section.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
          });
        });

        // Custom Cursor Follower
        const cursor = root.querySelector<HTMLElement>("[data-cursor]");
        const cursorText = root.querySelector<HTMLElement>("[data-cursor-text]");
        if (cursor && cursorText) {
          const cx = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3.out" });
          const cy = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3.out" });

          const onDocMove = (e: PointerEvent) => {
            cursor.classList.add("is-visible");
            cx(e.clientX);
            cy(e.clientY);
          };
          document.addEventListener("pointermove", onDocMove);
          cleanups.push(() => document.removeEventListener("pointermove", onDocMove));

          gsap.utils.toArray<HTMLElement>("[data-cursor-label]").forEach((target) => {
            const enter = () => {
              cursorText.textContent = target.dataset.cursorLabel || "";
              cursor.classList.add("has-label");
              gsap.to(cursor, { scale: 1, duration: 0.25, ease: "power3.out" });
            };
            const leave = () => {
              cursorText.textContent = "";
              cursor.classList.remove("has-label");
              gsap.to(cursor, { scale: 0.85, duration: 0.25, ease: "power3.out" });
            };
            target.addEventListener("pointerenter", enter);
            target.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              target.removeEventListener("pointerenter", enter);
              target.removeEventListener("pointerleave", leave);
            });
          });
        }
      }

      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis?.destroy();
    };
  }, [rootRef]);
}
