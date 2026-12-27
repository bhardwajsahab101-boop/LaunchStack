"use client";

import React, { Component, ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import HeroStaticFallback from "./HeroStaticFallback";

const HeroSculptureCanvas = dynamic(() => import("./HeroSculptureCanvas"), {
  ssr: false,
  loading: () => <HeroStaticFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function canUseInteractiveWebGL(): boolean {
  if (typeof window === "undefined") return false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const nav = window.navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) {
    return false;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export default function HeroStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const allowWebGL = useSyncExternalStore(
    subscribeReducedMotion,
    canUseInteractiveWebGL,
    () => false
  );
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && document.visibilityState === "visible");
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisibilityChange = () => {
      setIsVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[340px] sm:h-[420px] lg:h-[480px] rounded-2xl overflow-hidden border border-[#C9A24D]/25 bg-[#0D0D10]"
    >
      {allowWebGL ? (
        <WebGLErrorBoundary fallback={<HeroStaticFallback />}>
          <HeroSculptureCanvas active={isVisible} />
        </WebGLErrorBoundary>
      ) : (
        <HeroStaticFallback />
      )}

      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#9C968B]">
        <span>LaunchStack Core</span>
        <span className="text-[#C9A24D]">{allowWebGL ? "Interactive 3D" : "Architectural View"}</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#9C968B]">
        <span>SaaS &bull; Engineering &bull; Creative</span>
        <span>{allowWebGL ? "Move Pointer" : "Static Mode"}</span>
      </div>
    </div>
  );
}
