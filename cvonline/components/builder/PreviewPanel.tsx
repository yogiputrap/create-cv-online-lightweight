"use client";

import { useEffect, useRef, useState } from "react";
import { useCVStore } from "@/lib/store";
import { CVPreview } from "@/components/preview/CVPreview";

export function PreviewPanel() {
  const { cv } = useCVStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth - 32;
      const a4Width = 793;
      setScale(Math.min(containerWidth / a4Width, 1));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full bg-zinc-100 dark:bg-zinc-900 overflow-auto p-4">
      <div style={{ width: `${793 * scale}px`, margin: "0 auto", boxShadow: "0 4px 24px rgba(0,0,0,0.15)" }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: "793px" }}>
          <CVPreview cv={cv} />
        </div>
      </div>
    </div>
  );
}
