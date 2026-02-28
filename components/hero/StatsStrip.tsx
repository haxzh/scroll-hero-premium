"use client";

import { useLayoutEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";

const METRICS = [
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "X", label: "Growth Rate" }
];

export function StatsStrip() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      gsap.from("[data-metric]", {
        y: 36,
        opacity: 0,
        stagger: 0.14,
        ease: "power3.out",
        duration: 1,
        delay: 0.65
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((counter) => {
        const target = Number(counter.dataset.target || 0);
        const suffix = counter.dataset.suffix || "";

        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.6,
            ease: "power2.out",
            snap: { textContent: 1 },
            onUpdate() {
              const current = Number(counter.textContent || 0);
              counter.textContent = `${Math.round(current)}${suffix}`;
            }
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
      {METRICS.map((metric) => (
        <article
          data-metric
          key={metric.label}
          className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md"
        >
          <p className="font-[var(--font-space-grotesk)] text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            <span data-count data-target={metric.value} data-suffix={metric.suffix}>
              0{metric.suffix}
            </span>
          </p>
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-slate-300">{metric.label}</p>
        </article>
      ))}
    </div>
  );
}
