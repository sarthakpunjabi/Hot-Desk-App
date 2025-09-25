"use client";

import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dotRef.current) return;
      dotRef.current.style.transform = `translate3d(${e.clientX - 8}px, ${e.clientY - 8}px, 0)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={dotRef}
      style={{
        position: "fixed",
        pointerEvents: "none",
        width: 16,
        height: 16,
        borderRadius: 8,
        background: "rgba(255,182,0,0.95)",
        transform: "translate3d(-9999px,-9999px,0)",
        zIndex: 9999,
        mixBlendMode: "difference",
        transition: "transform 0.08s linear",
      }}
    />
  );
}
