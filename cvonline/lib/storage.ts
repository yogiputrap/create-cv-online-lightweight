"use client";

import type { CV } from "./cvSchema";

const DB_KEY = "cv_data";
const DRAFT_KEY = "cv_draft";

let idbAvailable: boolean | null = null;

async function checkIDB(): Promise<boolean> {
  if (idbAvailable !== null) return idbAvailable;
  try {
    const { get } = await import("idb-keyval");
    await get("__test__");
    idbAvailable = true;
  } catch { idbAvailable = false; }
  return idbAvailable;
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const { get } = await import("idb-keyval");
  return get<T>(key);
}

async function idbSet(key: string, value: unknown): Promise<void> {
  const { set } = await import("idb-keyval");
  return set(key, value);
}

async function idbDel(key: string): Promise<void> {
  const { del } = await import("idb-keyval");
  return del(key);
}

function lsGet<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch { return undefined; }
}

function lsSet(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function lsDel(key: string): void {
  try { localStorage.removeItem(key); } catch {}
}

export async function loadCV(): Promise<CV | undefined> {
  try {
    const ok = await checkIDB();
    if (ok) { const data = await idbGet<CV>(DB_KEY); if (data) return data; }
    return lsGet<CV>(DB_KEY);
  } catch { return lsGet<CV>(DB_KEY); }
}

export async function saveCV(cv: CV): Promise<void> {
  const updated = { ...cv, updatedAt: new Date().toISOString() };
  try {
    const ok = await checkIDB();
    if (ok) await idbSet(DB_KEY, updated); else lsSet(DB_KEY, updated);
  } catch { lsSet(DB_KEY, updated); }
}

export async function deleteCV(): Promise<void> {
  try { const ok = await checkIDB(); if (ok) await idbDel(DB_KEY); } catch {}
  lsDel(DB_KEY);
}

export async function saveDraft(cv: CV): Promise<void> {
  const draft = { ...cv, updatedAt: new Date().toISOString() };
  try {
    const ok = await checkIDB();
    if (ok) await idbSet(DRAFT_KEY, draft); else lsSet(DRAFT_KEY, draft);
  } catch { lsSet(DRAFT_KEY, draft); }
}

export async function loadDraft(): Promise<CV | undefined> {
  try {
    const ok = await checkIDB();
    if (ok) { const data = await idbGet<CV>(DRAFT_KEY); if (data) return data; }
    return lsGet<CV>(DRAFT_KEY);
  } catch { return lsGet<CV>(DRAFT_KEY); }
}

export function exportCVJson(cv: CV): void {
  const json = JSON.stringify(cv, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${cv.title || "cv"}_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importCVJson(file: File): Promise<CV> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try { resolve(JSON.parse(e.target?.result as string) as CV); }
      catch { reject(new Error("File JSON tidak valid")); }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsText(file);
  });
}
