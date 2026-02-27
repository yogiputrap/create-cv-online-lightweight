export interface ThemeTokens {
  id: string;
  name: string;
  slug: string;
  description: string;
  fontFamily: string;
  headingFont: string;
  fontSize: string;
  lineHeight: string;
  accentColor: string;
  accentLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderColor: string;
  bgPage: string;
  bgSection: string;
  sectionDivider: "line" | "space" | "colored" | "none";
  layout: "single" | "two-column" | "sidebar";
  spacing: "compact" | "normal" | "relaxed";
  borderRadius: string;
  preview: string;
}

export const THEMES: Record<string, ThemeTokens> = {
  professional: { id: "professional", name: "Professional", slug: "professional", description: "Desain bersih korporat yang cocok untuk posisi formal.", fontFamily: "'Inter', 'Segoe UI', sans-serif", headingFont: "'Inter', 'Segoe UI', sans-serif", fontSize: "14px", lineHeight: "1.6", accentColor: "#1e3a5f", accentLight: "#e8f0fe", textPrimary: "#111827", textSecondary: "#374151", textMuted: "#6b7280", borderColor: "#e5e7eb", bgPage: "#ffffff", bgSection: "#f9fafb", sectionDivider: "line", layout: "single", spacing: "normal", borderRadius: "2px", preview: "#1e3a5f" },
  blackwhite: { id: "blackwhite", name: "Black & White", slug: "blackwhite", description: "Kontras tinggi hitam putih, elegan dan timeless.", fontFamily: "'Georgia', 'Times New Roman', serif", headingFont: "'Georgia', serif", fontSize: "14px", lineHeight: "1.7", accentColor: "#000000", accentLight: "#f5f5f5", textPrimary: "#000000", textSecondary: "#1a1a1a", textMuted: "#555555", borderColor: "#000000", bgPage: "#ffffff", bgSection: "#ffffff", sectionDivider: "line", layout: "single", spacing: "normal", borderRadius: "0px", preview: "#000000" },
  creative: { id: "creative", name: "Creative", slug: "creative", description: "Layout dinamis dengan aksen warna kuat.", fontFamily: "'Poppins', 'DM Sans', sans-serif", headingFont: "'Poppins', sans-serif", fontSize: "13.5px", lineHeight: "1.6", accentColor: "#7c3aed", accentLight: "#f5f3ff", textPrimary: "#1e1b4b", textSecondary: "#312e81", textMuted: "#6d6aab", borderColor: "#e0e7ff", bgPage: "#ffffff", bgSection: "#f5f3ff", sectionDivider: "colored", layout: "sidebar", spacing: "normal", borderRadius: "8px", preview: "#7c3aed" },
  colorful: { id: "colorful", name: "Colorful", slug: "colorful", description: "Warna aksen kuat namun tetap profesional.", fontFamily: "'Plus Jakarta Sans', 'DM Sans', sans-serif", headingFont: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", lineHeight: "1.65", accentColor: "#0ea5e9", accentLight: "#f0f9ff", textPrimary: "#0c4a6e", textSecondary: "#075985", textMuted: "#0284c7", borderColor: "#bae6fd", bgPage: "#ffffff", bgSection: "#f0f9ff", sectionDivider: "colored", layout: "single", spacing: "relaxed", borderRadius: "6px", preview: "#0ea5e9" },
  minimal: { id: "minimal", name: "Minimal", slug: "minimal", description: "Whitespace besar, tipografi bersih.", fontFamily: "'Inter', system-ui, sans-serif", headingFont: "'Inter', system-ui, sans-serif", fontSize: "14px", lineHeight: "1.8", accentColor: "#18181b", accentLight: "#fafafa", textPrimary: "#18181b", textSecondary: "#3f3f46", textMuted: "#a1a1aa", borderColor: "#f4f4f5", bgPage: "#ffffff", bgSection: "#ffffff", sectionDivider: "space", layout: "single", spacing: "relaxed", borderRadius: "0px", preview: "#18181b" },
  modern: { id: "modern", name: "Modern", slug: "modern", description: "Desain kontemporer dengan elemen visual modern.", fontFamily: "'Outfit', 'DM Sans', sans-serif", headingFont: "'Outfit', sans-serif", fontSize: "14px", lineHeight: "1.6", accentColor: "#059669", accentLight: "#ecfdf5", textPrimary: "#064e3b", textSecondary: "#065f46", textMuted: "#6b7280", borderColor: "#d1fae5", bgPage: "#ffffff", bgSection: "#f0fdf4", sectionDivider: "colored", layout: "single", spacing: "normal", borderRadius: "4px", preview: "#059669" },
  ats: { id: "ats", name: "ATS-Friendly", slug: "ats", description: "Single column sederhana. Dioptimalkan untuk Applicant Tracking System.", fontFamily: "'Arial', 'Helvetica', sans-serif", headingFont: "'Arial', 'Helvetica', sans-serif", fontSize: "11pt", lineHeight: "1.5", accentColor: "#000000", accentLight: "#ffffff", textPrimary: "#000000", textSecondary: "#000000", textMuted: "#333333", borderColor: "#cccccc", bgPage: "#ffffff", bgSection: "#ffffff", sectionDivider: "line", layout: "single", spacing: "compact", borderRadius: "0px", preview: "#333333" },
};

export const THEME_LIST = Object.values(THEMES);
export function getTheme(id: string): ThemeTokens { return THEMES[id] || THEMES.professional; }
