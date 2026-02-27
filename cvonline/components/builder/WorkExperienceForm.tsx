"use client";

import { useState } from "react";
import { useCVStore } from "@/lib/store";
import type { WorkExperienceItem } from "@/lib/cvSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, X } from "lucide-react";

function newItem(): WorkExperienceItem { return { id: crypto.randomUUID(), company: "", role: "", location: "", startDate: "", endDate: "", current: false, bullets: [], achievements: [], technologies: [] }; }

export function WorkExperienceForm() {
  const { cv, updateCV } = useCVStore();
  const items = cv.workExperience;
  const [expanded, setExpanded] = useState<string | null>(items[0]?.id ?? null);
  const [newBullet, setNewBullet] = useState<Record<string, string>>({});
  const [newTech, setNewTech] = useState<Record<string, string>>({});

  const updateItems = (updated: WorkExperienceItem[]) => { updateCV((c) => ({ ...c, workExperience: updated })); };
  const addItem = () => { const item = newItem(); updateItems([item, ...items]); setExpanded(item.id); };
  const removeItem = (id: string) => { updateItems(items.filter((i) => i.id !== id)); };
  const updateField = (id: string, field: string, value: unknown) => { updateItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i))); };
  const addBullet = (id: string) => { const text = newBullet[id]?.trim(); if (!text) return; const item = items.find((i) => i.id === id)!; updateField(id, "bullets", [...item.bullets, text]); setNewBullet((p) => ({ ...p, [id]: "" })); };
  const removeBullet = (id: string, idx: number) => { const item = items.find((i) => i.id === id)!; updateField(id, "bullets", item.bullets.filter((_, i) => i !== idx)); };
  const addTech = (id: string) => { const text = newTech[id]?.trim(); if (!text) return; const item = items.find((i) => i.id === id)!; updateField(id, "technologies", [...item.technologies, text]); setNewTech((p) => ({ ...p, [id]: "" })); };
  const removeTech = (id: string, tech: string) => { const item = items.find((i) => i.id === id)!; updateField(id, "technologies", item.technologies.filter((t) => t !== tech)); };

  return (
    <div className="space-y-3">
      <Button size="sm" onClick={addItem} className="w-full" variant="outline"><Plus className="h-4 w-4 mr-1" /> Tambah Pengalaman</Button>
      {items.map((item) => (
        <div key={item.id} className="border rounded-lg overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 bg-muted/40 cursor-pointer" onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
            <div className="mr-auto"><span className="text-sm font-medium">{item.role || "Posisi Baru"} {item.company && <span className="text-muted-foreground font-normal">@ {item.company}</span>}</span></div>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}><Trash2 className="h-3.5 w-3.5" /></Button>
          </div>
          {expanded === item.id && (
            <div className="p-3 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div><Label className="text-xs">Posisi</Label><Input value={item.role} onChange={(e) => updateField(item.id, "role", e.target.value)} placeholder="Senior Developer" className="h-8 text-sm" /></div>
                <div><Label className="text-xs">Perusahaan</Label><Input value={item.company} onChange={(e) => updateField(item.id, "company", e.target.value)} placeholder="PT. Teknologi" className="h-8 text-sm" /></div>
                <div><Label className="text-xs">Mulai</Label><Input value={item.startDate} onChange={(e) => updateField(item.id, "startDate", e.target.value)} placeholder="2022-01" className="h-8 text-sm" /></div>
                <div><Label className="text-xs">Selesai</Label><Input value={item.endDate} onChange={(e) => updateField(item.id, "endDate", e.target.value)} placeholder="2024-06" className="h-8 text-sm" /></div>
              </div>
              <div>
                <Label className="text-xs">Deskripsi Pekerjaan</Label>
                <div className="space-y-1.5 mb-2">{item.bullets.map((b, i) => (<div key={i} className="flex items-start gap-2"><span className="mt-1 text-muted-foreground text-xs">•</span><Textarea value={b} onChange={(e) => { const updated = [...item.bullets]; updated[i] = e.target.value; updateField(item.id, "bullets", updated); }} rows={2} className="text-sm flex-1" /><Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => removeBullet(item.id, i)}><X className="h-3.5 w-3.5" /></Button></div>))}</div>
                <div className="flex gap-2"><Input value={newBullet[item.id] || ""} onChange={(e) => setNewBullet((p) => ({ ...p, [item.id]: e.target.value }))} placeholder="Tambah deskripsi..." className="h-8 text-sm" onKeyDown={(e) => e.key === "Enter" && addBullet(item.id)} /><Button size="sm" variant="outline" onClick={() => addBullet(item.id)} className="h-8"><Plus className="h-3.5 w-3.5" /></Button></div>
              </div>
              <div>
                <Label className="text-xs">Teknologi</Label>
                <div className="flex flex-wrap gap-1.5 mb-2">{item.technologies.map((t) => (<Badge key={t} variant="secondary" className="text-xs gap-1">{t}<button onClick={() => removeTech(item.id, t)}><X className="h-3 w-3" /></button></Badge>))}</div>
                <div className="flex gap-2"><Input value={newTech[item.id] || ""} onChange={(e) => setNewTech((p) => ({ ...p, [item.id]: e.target.value }))} placeholder="React, TypeScript..." className="h-8 text-sm" onKeyDown={(e) => e.key === "Enter" && addTech(item.id)} /><Button size="sm" variant="outline" onClick={() => addTech(item.id)} className="h-8"><Plus className="h-3.5 w-3.5" /></Button></div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
