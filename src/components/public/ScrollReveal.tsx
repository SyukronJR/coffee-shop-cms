// src/components/public/ScrollReveal.tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
  /** True untuk elemen yang sudah terlihat di awal (Hero) agar langsung muncul saat buka */
  immediate?: boolean;
  /** True jika cukup muncul sekali (tidak di-hide lagi saat keluar viewport) */
  once?: boolean;
};

export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  yOffset = 28,
  immediate = false,
  once = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    let timeoutId: number | undefined;
    let hasShown = immediate;

    if (immediate) {
      timeoutId = window.setTimeout(() => setVisible(true), 30);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            hasShown = true;
            window.clearTimeout(timeoutId);
            timeoutId = window.setTimeout(() => setVisible(true), delayMs);
            if (once) observer.unobserve(entry.target);
          } else if (!once && !immediate) {
            window.clearTimeout(timeoutId);
            setVisible(false);
          } else if (!once && hasShown) {
            // Untuk immediate, biarkan tetap terlihat kecuali user sudah scroll jauh keluar
            window.clearTimeout(timeoutId);
            setVisible(false);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px 40px 0px",
      }
    );

    observer.observe(el);

    return () => {
      window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [delayMs, immediate, once]);

  return (
    <div
      ref={ref}
      style={{
        transform: visible
          ? "translate3d(0, 0, 0) scale(1)"
          : `translate3d(0, ${yOffset}px, 0) scale(0.985)`,
      }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}