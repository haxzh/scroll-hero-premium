"use client";

import { useLayoutEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";
import { StatsStrip } from "@/components/hero/StatsStrip";

const TITLE = "WELCOME ITZFIZZ";

export function PremiumHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const titleWrapRef = useRef<HTMLHeadingElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const layerOneRef = useRef<HTMLDivElement | null>(null);
  const layerTwoRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>("[data-letter]");
      const mm = gsap.matchMedia();

      gsap.set(letters, { y: 46, opacity: 0 });

      gsap.to(letters, {
        y: 0,
        opacity: 1,
        ease: "power4.out",
        duration: 1.1,
        stagger: 0.05,
        delay: 0.18
      });

      mm.add("(min-width: 768px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=170%",
            scrub: true,
            pin: true,
            invalidateOnRefresh: true
          }
        });

        timeline
          .to(
            orbRef.current,
            {
              yPercent: -34,
              scale: 1.22,
              rotation: 11,
              transformOrigin: "50% 50%",
              force3D: true,
              ease: "none"
            },
            0
          )
          .to(
            titleWrapRef.current,
            {
              opacity: 0.16,
              yPercent: -26,
              ease: "none"
            },
            0
          )
          .to(
            layerOneRef.current,
            {
              yPercent: -18,
              xPercent: -6,
              scale: 1.06,
              ease: "none"
            },
            0
          )
          .to(
            layerTwoRef.current,
            {
              yPercent: -30,
              xPercent: 5,
              scale: 1.1,
              ease: "none"
            },
            0
          );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.to(orbRef.current, {
          yPercent: -18,
          scale: 1.09,
          rotation: 6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      });
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className="relative isolate h-[220vh] w-full bg-mesh-night">
      <div className="absolute inset-0 opacity-80" aria-hidden>
        <div
          ref={layerOneRef}
          className="absolute -left-28 top-12 h-72 w-72 rounded-full bg-cyan-300/10 blur-[90px] will-change-transform"
        />
        <div
          ref={layerTwoRef}
          className="absolute -right-16 bottom-16 h-80 w-80 rounded-full bg-lime-200/10 blur-[120px] will-change-transform"
        />
      </div>

      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 sm:px-8 lg:px-16">
        <div className="relative z-20 w-full max-w-6xl">
          <p className="mb-5 text-xs uppercase tracking-[0.56em] text-slate-400 sm:text-sm">
            crafted for cinematic motion
          </p>

          <h1
            ref={titleWrapRef}
            className="font-[var(--font-space-grotesk)] text-[clamp(2.2rem,9.6vw,8rem)] font-bold uppercase leading-[0.92] tracking-[0.18em] text-white will-change-transform"
            style={{ textWrap: "balance" }}
          >
            {Array.from(TITLE).map((letter, index) => (
              <span
                data-letter
                key={`${letter}-${index}`}
                className="inline-block will-change-transform"
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-2xl text-sm text-slate-300 sm:text-base">
            Scroll to orchestrate a fluid product-reveal style sequence with precision-timed movement,
            atmospheric depth, and premium interpolation.
          </p>

          <StatsStrip />
        </div>

        <div
          ref={orbRef}
          className="pointer-events-none absolute left-1/2 top-[58%] z-10 h-[54vmin] w-[54vmin] min-h-[260px] min-w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
          style={{
            transform: "translate3d(-50%, -50%, 0)",
            background:
              "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.78) 0%, rgba(125,249,255,0.86) 28%, rgba(45,120,255,0.3) 60%, rgba(5,7,13,0) 72%)",
            boxShadow: "0 0 180px rgba(125, 249, 255, 0.28), inset 0 -20px 55px rgba(4, 8, 18, 0.55)"
          }}
          aria-hidden
        >
          <div className="absolute inset-[11%] rounded-full border border-white/30" />
          <div className="absolute inset-[21%] rounded-full border border-white/25" />
          <div className="absolute inset-[34%] rounded-full border border-white/20" />
        </div>
      </div>
    </section>
  );
}
