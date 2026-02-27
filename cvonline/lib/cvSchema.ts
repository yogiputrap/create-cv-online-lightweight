import { z } from "zod";

export const ProfileSchema = z.object({
  name: z.string().default(""),
  headline: z.string().default(""),
  location: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  website: z.string().default(""),
  linkedin: z.string().default(""),
  github: z.string().default(""),
  photo: z.string().optional(),
});

export const SummarySchema = z.object({ content: z.string().default("") });

export const WorkExperienceItemSchema = z.object({
  id: z.string(),
  company: z.string().default(""),
  role: z.string().default(""),
  location: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  current: z.boolean().default(false),
  bullets: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
});

export const EducationItemSchema = z.object({
  id: z.string(),
  school: z.string().default(""),
  degree: z.string().default(""),
  field: z.string().default(""),
  location: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  current: z.boolean().default(false),
  gpa: z.string().optional(),
  description: z.string().default(""),
});

export const SkillItemSchema = z.object({
  id: z.string(),
  category: z.string().default(""),
  skills: z.array(z.string()).default([]),
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  description: z.string().default(""),
  url: z.string().default(""),
  github: z.string().default(""),
  technologies: z.array(z.string()).default([]),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  highlights: z.array(z.string()).default([]),
});

export const CertificationItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  issuer: z.string().default(""),
  date: z.string().default(""),
  url: z.string().default(""),
  credentialId: z.string().default(""),
});

export const AwardItemSchema = z.object({
  id: z.string(),
  title: z.string().default(""),
  issuer: z.string().default(""),
  date: z.string().default(""),
  description: z.string().default(""),
});

export const LanguageItemSchema = z.object({
  id: z.string(),
  language: z.string().default(""),
  proficiency: z.enum(["Native", "Fluent", "Advanced", "Intermediate", "Basic"]).default("Intermediate"),
});

export const VolunteerItemSchema = z.object({
  id: z.string(),
  organization: z.string().default(""),
  role: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  current: z.boolean().default(false),
  description: z.string().default(""),
});

export const ReferenceItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  title: z.string().default(""),
  company: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  relationship: z.string().default(""),
});

export const SectionVisibilitySchema = z.object({
  profile: z.boolean().default(true),
  summary: z.boolean().default(true),
  workExperience: z.boolean().default(true),
  education: z.boolean().default(true),
  skills: z.boolean().default(true),
  projects: z.boolean().default(true),
  certifications: z.boolean().default(false),
  awards: z.boolean().default(false),
  languages: z.boolean().default(true),
  volunteer: z.boolean().default(false),
  references: z.boolean().default(false),
});

export const CVSchema = z.object({
  id: z.string(),
  title: z.string().default("My CV"),
  theme: z.string().default("professional"),
  createdAt: z.string(),
  updatedAt: z.string(),
  profile: ProfileSchema,
  summary: SummarySchema,
  workExperience: z.array(WorkExperienceItemSchema).default([]),
  education: z.array(EducationItemSchema).default([]),
  skills: z.array(SkillItemSchema).default([]),
  projects: z.array(ProjectItemSchema).default([]),
  certifications: z.array(CertificationItemSchema).default([]),
  awards: z.array(AwardItemSchema).default([]),
  languages: z.array(LanguageItemSchema).default([]),
  volunteer: z.array(VolunteerItemSchema).default([]),
  references: z.array(ReferenceItemSchema).default([]),
  sectionVisibility: SectionVisibilitySchema,
  sectionOrder: z.array(z.string()).default([
    "summary", "workExperience", "education", "skills", "projects",
    "certifications", "awards", "languages", "volunteer", "references",
  ]),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Summary = z.infer<typeof SummarySchema>;
export type WorkExperienceItem = z.infer<typeof WorkExperienceItemSchema>;
export type EducationItem = z.infer<typeof EducationItemSchema>;
export type SkillItem = z.infer<typeof SkillItemSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type CertificationItem = z.infer<typeof CertificationItemSchema>;
export type AwardItem = z.infer<typeof AwardItemSchema>;
export type LanguageItem = z.infer<typeof LanguageItemSchema>;
export type VolunteerItem = z.infer<typeof VolunteerItemSchema>;
export type ReferenceItem = z.infer<typeof ReferenceItemSchema>;
export type SectionVisibility = z.infer<typeof SectionVisibilitySchema>;
export type CV = z.infer<typeof CVSchema>;
export type SectionKey = keyof SectionVisibility;

export function createEmptyCV(): CV {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: "CV Saya",
    theme: "professional",
    createdAt: now,
    updatedAt: now,
    profile: { name: "", headline: "", location: "", email: "", phone: "", website: "", linkedin: "", github: "" },
    summary: { content: "" },
    workExperience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    awards: [],
    languages: [],
    volunteer: [],
    references: [],
    sectionVisibility: { profile: true, summary: true, workExperience: true, education: true, skills: true, projects: true, certifications: false, awards: false, languages: true, volunteer: false, references: false },
    sectionOrder: ["summary", "workExperience", "education", "skills", "projects", "certifications", "awards", "languages", "volunteer", "references"],
  };
}

export function createSampleCV(): CV {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: "CV Contoh",
    theme: "professional",
    createdAt: now,
    updatedAt: now,
    profile: {
      name: "Budi Santoso",
      headline: "Senior Frontend Developer",
      location: "Jakarta, Indonesia",
      email: "budi.santoso@email.com",
      phone: "+62 812-3456-7890",
      website: "https://budisantoso.dev",
      linkedin: "linkedin.com/in/budisantoso",
      github: "github.com/budisantoso",
    },
    summary: { content: "Frontend developer berpengalaman 5+ tahun dalam membangun aplikasi web modern dengan React, TypeScript, dan Next.js." },
    workExperience: [
      {
        id: crypto.randomUUID(),
        company: "TechCorp Indonesia",
        role: "Senior Frontend Developer",
        location: "Jakarta, Indonesia",
        startDate: "2021-03",
        endDate: "",
        current: true,
        bullets: ["Memimpin pengembangan dashboard analytics", "Meningkatkan performa aplikasi 40%"],
        achievements: ["Employee of the Quarter Q2 2023"],
        technologies: ["React", "TypeScript", "Next.js"],
      },
    ],
    education: [
      { id: crypto.randomUUID(), school: "Universitas Indonesia", degree: "Sarjana Komputer", field: "Ilmu Komputer", location: "Depok", startDate: "2015-08", endDate: "2019-07", current: false, gpa: "3.75" },
    ],
    skills: [
      { id: crypto.randomUUID(), category: "Frontend", skills: ["React", "Next.js", "TypeScript"] },
    ],
    projects: [],
    certifications: [],
    awards: [],
    languages: [
      { id: crypto.randomUUID(), language: "Bahasa Indonesia", proficiency: "Native" },
      { id: crypto.randomUUID(), language: "English", proficiency: "Fluent" },
    ],
    volunteer: [],
    references: [],
    sectionVisibility: { profile: true, summary: true, workExperience: true, education: true, skills: true, projects: true, certifications: true, awards: false, languages: true, volunteer: false, references: false },
    sectionOrder: ["summary", "workExperience", "education", "skills", "projects", "certifications", "awards", "languages", "volunteer", "references"],
  };
}
