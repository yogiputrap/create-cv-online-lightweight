"use client";

import { useCVStore } from "@/lib/store";
import { THEME_LIST } from "@/lib/themes";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProfileForm } from "./ProfileForm";
import { SummaryForm } from "./SummaryForm";
import { WorkExperienceForm } from "./WorkExperienceForm";
import { EducationForm, SkillsForm, LanguagesForm } from "./OtherForms";
import { Check } from "lucide-react";
import type { SectionKey } from "@/lib/cvSchema";

function ThemePicker() {
  const { cv, setTheme } = useCVStore();
  return (
    <div className="grid grid-cols-4 gap-2">
      {THEME_LIST.map((theme) => (
        <button key={theme.id} onClick={() => setTheme(theme.id)} className="relative flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all hover:shadow-sm" style={{ borderColor: cv.theme === theme.id ? theme.accentColor : "transparent" }}>
          <div className="w-full h-6 rounded" style={{ backgroundColor: theme.preview }} />
          <span className="text-xs">{theme.name}</span>
          {cv.theme === theme.id && <div className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary flex items-center justify-center"><Check className="h-2.5 w-2.5 text-primary-foreground" /></div>}
        </button>
      ))}
    </div>
  );
}

function SectionManager() {
  const { cv, toggleSection } = useCVStore();
  const vis = cv.sectionVisibility;
  const labels: Record<string, string> = { summary: "Ringkasan", workExperience: "Pengalaman", education: "Pendidikan", skills: "Keahlian", projects: "Proyek", certifications: "Sertifikasi", awards: "Penghargaan", languages: "Bahasa", volunteer: "Volunteer", references: "Referensi" };
  return (
    <div className="space-y-2">
      {(Object.keys(vis) as SectionKey[]).filter((k) => k !== "profile").map((key) => (
        <div key={key} className="flex items-center justify-between py-1">
          <Label className="text-sm cursor-pointer">{labels[key] || key}</Label>
          <Switch checked={vis[key]} onCheckedChange={() => toggleSection(key)} />
        </div>
      ))}
    </div>
  );
}

export function EditorPanel() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        <div><h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Pilih Tema</h3><ThemePicker /></div>
        <div><h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Tampilkan Seksi</h3><SectionManager /></div>
        <Accordion type="multiple" defaultValue={["profile"]} className="space-y-1">
          <AccordionItem value="profile" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Profil</AccordionTrigger><AccordionContent className="px-3 pb-3"><ProfileForm /></AccordionContent></AccordionItem>
          <AccordionItem value="summary" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Ringkasan</AccordionTrigger><AccordionContent className="px-3 pb-3"><SummaryForm /></AccordionContent></AccordionItem>
          <AccordionItem value="work" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Pengalaman Kerja</AccordionTrigger><AccordionContent className="px-3 pb-3"><WorkExperienceForm /></AccordionContent></AccordionItem>
          <AccordionItem value="edu" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Pendidikan</AccordionTrigger><AccordionContent className="px-3 pb-3"><EducationForm /></AccordionContent></AccordionItem>
          <AccordionItem value="skills" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Keahlian</AccordionTrigger><AccordionContent className="px-3 pb-3"><SkillsForm /></AccordionContent></AccordionItem>
          <AccordionItem value="lang" className="border rounded-lg"><AccordionTrigger className="px-3 py-2.5 text-sm font-medium">Bahasa</AccordionTrigger><AccordionContent className="px-3 pb-3"><LanguagesForm /></AccordionContent></AccordionItem>
        </Accordion>
      </div>
    </ScrollArea>
  );
}
