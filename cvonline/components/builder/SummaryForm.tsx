"use client";

import { useCVStore } from "@/lib/store";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCallback } from "react";

export function SummaryForm() {
  const { cv, updateCV } = useCVStore();
  const update = useCallback((value: string) => { updateCV((c) => ({ ...c, summary: { content: value } })); }, [updateCV]);
  return (
    <div>
      <Label className="mb-1.5 block">Ringkasan Profesional</Label>
      <Textarea value={cv.summary.content} onChange={(e) => update(e.target.value)} placeholder="Tuliskan ringkasan singkat tentang diri Anda..." rows={4} />
      <p className="mt-1.5 text-xs text-muted-foreground">{cv.summary.content.length} karakter</p>
    </div>
  );
}
