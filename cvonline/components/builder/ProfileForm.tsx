"use client";

import { useCallback } from "react";
import { useCVStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";

export function ProfileForm() {
  const { cv, updateCV } = useCVStore();
  const profile = cv.profile;
  const update = useCallback((field: string, value: string) => { updateCV((c) => ({ ...c, profile: { ...c.profile, [field]: value } })); }, [updateCV]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><Label className="flex items-center gap-1.5 mb-1.5"><User className="h-3.5 w-3.5" /> Nama Lengkap</Label><Input value={profile.name} onChange={(e) => update("name", e.target.value)} placeholder="Budi Santoso" /></div>
        <div className="sm:col-span-2"><Label className="mb-1.5 block">Posisi / Headline</Label><Input value={profile.headline} onChange={(e) => update("headline", e.target.value)} placeholder="Senior Frontend Developer" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><Mail className="h-3.5 w-3.5" /> Email</Label><Input type="email" value={profile.email} onChange={(e) => update("email", e.target.value)} placeholder="nama@email.com" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><Phone className="h-3.5 w-3.5" /> Telepon</Label><Input value={profile.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+62 812-3456-7890" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><MapPin className="h-3.5 w-3.5" /> Lokasi</Label><Input value={profile.location} onChange={(e) => update("location", e.target.value)} placeholder="Jakarta, Indonesia" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><Globe className="h-3.5 w-3.5" /> Website</Label><Input value={profile.website} onChange={(e) => update("website", e.target.value)} placeholder="https://portfolio.com" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><Linkedin className="h-3.5 w-3.5" /> LinkedIn</Label><Input value={profile.linkedin} onChange={(e) => update("linkedin", e.target.value)} placeholder="linkedin.com/in/nama" /></div>
        <div><Label className="flex items-center gap-1.5 mb-1.5"><Github className="h-3.5 w-3.5" /> GitHub</Label><Input value={profile.github} onChange={(e) => update("github", e.target.value)} placeholder="github.com/username" /></div>
      </div>
    </div>
  );
}
