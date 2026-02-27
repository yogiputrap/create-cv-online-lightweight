"use client";

import { useState } from "react";
import { useCVStore } from "@/lib/store";
import type { EducationItem, SkillItem, LanguageItem } from "@/lib/cvSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, X } from "lucide-react";

export function EducationForm() {
  const { cv, updateCV } = useCVStore();
  const items = cv.education;
  const updateItems = (updated: EducationItem[]) => updateCV((c) => ({ ...c, education: updated }));
  const addItem = () => updateItems([...items, { id: crypto.randomUUID(), school: "", degree: "", field: "", location: "", startDate: "", endDate: "", current: false, description: "" }]);
  const removeItem = (id: string) => updateItems(items.filter((i) => i.id !== id));
  const updateField = (id: string, field: string, value: string) => updateItems(items.map((i) => i.id === id ? { ...i, [field]: value } : i));
  return (
    <div className="space-y-3">
      <Button size="sm" onClick={addItem} className="w-full" variant="outline"><Plus className="h-4 w-4 mr-1" /> Tambah Pendidikan</Button>
      {items.map((item) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2">
          <div className="flex justify-end"><Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => removeItem(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button></div>
          <div className="grid grid-cols-2 gap-2">
            <div><Label className="text-xs">Gelar</Label><Input value={item.degree} onChange={(e) => updateField(item.id, "degree", e.target.value)} placeholder="S1" className="h-8 text-sm" /></div>
            <div><Label className="text-xs">Jurusan</Label><Input value={item.field} onChange={(e) => updateField(item.id, "field", e.target.value)} placeholder="Ilmu Komputer" className="h-8 text-sm" /></div>
            <div className="col-span-2"><Label className="text-xs">Institusi</Label><Input value={item.school} onChange={(e) => updateField(item.id, "school", e.target.value)} placeholder="Universitas Indonesia" className="h-8 text-sm" /></div>
            <div><Label className="text-xs">Mulai</Label><Input value={item.startDate} onChange={(e) => updateField(item.id, "startDate", e.target.value)} placeholder="2018-08" className="h-8 text-sm" /></div>
            <div><Label className="text-xs">Selesai</Label><Input value={item.endDate} onChange={(e) => updateField(item.id, "endDate", e.target.value)} placeholder="2022-07" className="h-8 text-sm" /></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsForm() {
  const { cv, updateCV } = useCVStore();
  const items = cv.skills;
  const [newSkill, setNewSkill] = useState<Record<string, string>>({});
  const updateItems = (updated: SkillItem[]) => updateCV((c) => ({ ...c, skills: updated }));
  const addItem = () => updateItems([...items, { id: crypto.randomUUID(), category: "", skills: [] }]);
  const removeItem = (id: string) => updateItems(items.filter((i) => i.id !== id));
  const updateField = (id: string, field: string, value: unknown) => updateItems(items.map((i) => i.id === id ? { ...i, [field]: value } : i));
  const addSkill = (id: string) => { const text = newSkill[id]?.trim(); if (!text) return; const item = items.find((i) => i.id === id); if (item) { updateField(id, "skills", [...item.skills, text]); setNewSkill((p) => ({ ...p, [id]: "" })); } };
  return (
    <div className="space-y-3">
      <Button size="sm" onClick={addItem} className="w-full" variant="outline"><Plus className="h-4 w-4 mr-1" /> Tambah Kategori</Button>
      {items.map((item) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2"><Input value={item.category} onChange={(e) => updateField(item.id, "category", e.target.value)} placeholder="Kategori" className="h-8 text-sm flex-1" /><Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => removeItem(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button></div>
          <div className="flex flex-wrap gap-1">{item.skills.map((s) => (<Badge key={s} variant="secondary" className="text-xs gap-1">{s}<button onClick={() => updateField(item.id, "skills", item.skills.filter((x) => x !== s))}><X className="h-3 w-3" /></button></Badge>))}</div>
          <div className="flex gap-2"><Input value={newSkill[item.id] || ""} onChange={(e) => setNewSkill((p) => ({ ...p, [item.id]: e.target.value }))} placeholder="Tambah skill" className="h-8 text-sm" onKeyDown={(e) => e.key === "Enter" && addSkill(item.id)} /><Button size="sm" variant="outline" onClick={() => addSkill(item.id)} className="h-8"><Plus className="h-3.5 w-3.5" /></Button></div>
        </div>
      ))}
    </div>
  );
}

export function LanguagesForm() {
  const { cv, updateCV } = useCVStore();
  const items = cv.languages;
  const updateItems = (updated: LanguageItem[]) => updateCV((c) => ({ ...c, languages: updated }));
  const addItem = () => updateItems([...items, { id: crypto.randomUUID(), language: "", proficiency: "Intermediate" }]);
  const removeItem = (id: string) => updateItems(items.filter((i) => i.id !== id));
  const updateField = (id: string, field: string, value: string) => updateItems(items.map((i) => i.id === id ? { ...i, [field]: value } : i));
  return (
    <div className="space-y-3">
      <Button size="sm" onClick={addItem} className="w-full" variant="outline"><Plus className="h-4 w-4 mr-1" /> Tambah Bahasa</Button>
      {items.map((item) => (
        <div key={item.id} className="flex items-end gap-2">
          <div className="flex-1"><Label className="text-xs">Bahasa</Label><Input value={item.language} onChange={(e) => updateField(item.id, "language", e.target.value)} placeholder="Bahasa Indonesia" className="h-8 text-sm" /></div>
          <div className="flex-1"><Label className="text-xs">Tingkat</Label><select value={item.proficiency} onChange={(e) => updateField(item.id, "proficiency", e.target.value)} className="h-8 text-sm w-full rounded-md border border-input bg-background px-3"><option>Native</option><option>Fluent</option><option>Advanced</option><option>Intermediate</option><option>Basic</option></select></div>
          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => removeItem(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
        </div>
      ))}
    </div>
  );
}
