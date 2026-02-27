"use client";

import type { CV } from "@/lib/cvSchema";
import { THEMES } from "@/lib/themes";
import { Mail, Phone, MapPin } from "lucide-react";

interface CVPreviewProps { cv: CV; }

function formatDate(d: string | undefined): string {
  if (!d) return "";
  const [year, month] = d.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
  return `${months[parseInt(month) - 1] || month} ${year}`;
}

export function CVPreview({ cv }: CVPreviewProps) {
  const theme = THEMES[cv.theme] || THEMES.professional;
  const vis = cv.sectionVisibility;

  return (
    <div id="cv-preview" className="cv-document" style={{ fontFamily: theme.fontFamily, fontSize: theme.fontSize, lineHeight: theme.lineHeight, color: theme.textPrimary, backgroundColor: theme.bgPage, width: "210mm", minHeight: "297mm", padding: "14mm 16mm", boxSizing: "border-box" }}>
      {vis.profile && (
        <div className="cv-header mb-4" style={{ borderBottom: `2px solid ${theme.accentColor}`, paddingBottom: "10px", marginBottom: "14px" }}>
          <div style={{ fontSize: "20px", fontWeight: "700", color: theme.accentColor }}>{cv.profile.name || "Nama Anda"}</div>
          {cv.profile.headline && <div style={{ fontSize: "13px", color: theme.textSecondary }}>{cv.profile.headline}</div>}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
            {cv.profile.email && <span className="flex items-center gap-1" style={{ color: theme.textMuted, fontSize: "11px" }}><Mail className="h-2.5 w-2.5" />{cv.profile.email}</span>}
            {cv.profile.phone && <span className="flex items-center gap-1" style={{ color: theme.textMuted, fontSize: "11px" }}><Phone className="h-2.5 w-2.5" />{cv.profile.phone}</span>}
            {cv.profile.location && <span className="flex items-center gap-1" style={{ color: theme.textMuted, fontSize: "11px" }}><MapPin className="h-2.5 w-2.5" />{cv.profile.location}</span>}
          </div>
        </div>
      )}

      {vis.summary && cv.summary.content && (
        <div className="mb-4">
          <div style={{ borderBottom: `1px solid ${theme.accentColor}`, paddingBottom: "2px", marginBottom: "6px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", color: theme.accentColor }}>Tentang Saya</div>
          <p style={{ color: theme.textSecondary, fontSize: "12px" }}>{cv.summary.content}</p>
        </div>
      )}

      {vis.workExperience && cv.workExperience.length > 0 && (
        <div className="mb-4">
          <div style={{ borderBottom: `1px solid ${theme.accentColor}`, paddingBottom: "2px", marginBottom: "6px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", color: theme.accentColor }}>Pengalaman Kerja</div>
          {cv.workExperience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between"><span style={{ fontWeight: "600", fontSize: "12px" }}>{exp.role}</span><span style={{ color: theme.textMuted, fontSize: "11px" }}>{formatDate(exp.startDate)} — {exp.current ? "Sekarang" : formatDate(exp.endDate)}</span></div>
              <div style={{ color: theme.accentColor, fontSize: "11px" }}>{exp.company}</div>
              {exp.bullets.length > 0 && <ul className="list-disc ml-4 mt-1">{exp.bullets.map((b, i) => <li key={i} style={{ color: theme.textSecondary, fontSize: "11px" }}>{b}</li>)}</ul>}
            </div>
          ))}
        </div>
      )}

      {vis.education && cv.education.length > 0 && (
        <div className="mb-4">
          <div style={{ borderBottom: `1px solid ${theme.accentColor}`, paddingBottom: "2px", marginBottom: "6px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", color: theme.accentColor }}>Pendidikan</div>
          {cv.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between"><span style={{ fontWeight: "600", fontSize: "12px" }}>{edu.degree} — {edu.field}</span><span style={{ color: theme.textMuted, fontSize: "11px" }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</span></div>
              <div style={{ color: theme.accentColor, fontSize: "11px" }}>{edu.school}</div>
            </div>
          ))}
        </div>
      )}

      {vis.skills && cv.skills.length > 0 && (
        <div className="mb-4">
          <div style={{ borderBottom: `1px solid ${theme.accentColor}`, paddingBottom: "2px", marginBottom: "6px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", color: theme.accentColor }}>Keahlian</div>
          {cv.skills.map((group) => (
            <div key={group.id} style={{ fontSize: "12px" }}><span style={{ fontWeight: "600" }}>{group.category}: </span><span style={{ color: theme.textSecondary }}>{group.skills.join(", ")}</span></div>
          ))}
        </div>
      )}

      {vis.languages && cv.languages.length > 0 && (
        <div className="mb-4">
          <div style={{ borderBottom: `1px solid ${theme.accentColor}`, paddingBottom: "2px", marginBottom: "6px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", color: theme.accentColor }}>Bahasa</div>
          <div className="flex flex-wrap gap-4">{cv.languages.map((lang) => <span key={lang.id} style={{ fontSize: "12px" }}><span style={{ fontWeight: "600" }}>{lang.language}</span> <span style={{ color: theme.textMuted }}>— {lang.proficiency}</span></span>)}</div>
        </div>
      )}
    </div>
  );
}
