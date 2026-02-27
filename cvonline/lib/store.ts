"use client";

import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { CV, SectionKey } from "./cvSchema";
import { createEmptyCV } from "./cvSchema";
import { loadCV, saveCV, loadDraft, saveDraft } from "./storage";

const AUTOSAVE_DEBOUNCE = 1500;

interface CVStore {
  cv: CV;
  isLoaded: boolean;
  isSaving: boolean;
  lastSaved: Date | null;
  history: Array<{ cv: CV; timestamp: number }>;
  historyPointer: number;
  canUndo: boolean;
  canRedo: boolean;
  initStore: () => Promise<void>;
  updateCV: (updater: (cv: CV) => CV) => void;
  setTheme: (theme: string) => void;
  toggleSection: (key: SectionKey) => void;
  undo: () => void;
  redo: () => void;
  resetCV: () => void;
  loadSampleCV: () => void;
}

let autosaveTimer: ReturnType<typeof setTimeout> | null = null;

export const useCVStore = create<CVStore>()(
  subscribeWithSelector((set, get) => ({
    cv: createEmptyCV(),
    isLoaded: false,
    isSaving: false,
    lastSaved: null,
    history: [],
    historyPointer: -1,
    canUndo: false,
    canRedo: false,

    initStore: async () => {
      try {
        const draft = await loadDraft();
        const persisted = await loadCV();
        const cv = draft || persisted || createEmptyCV();
        set({ cv, isLoaded: true, history: [{ cv, timestamp: Date.now() }], historyPointer: 0, canUndo: false, canRedo: false, lastSaved: persisted ? new Date() : null });
      } catch { set({ cv: createEmptyCV(), isLoaded: true }); }
    },

    updateCV: (updater) => {
      const { cv, history, historyPointer } = get();
      const next = updater({ ...cv, updatedAt: new Date().toISOString() });
      const trimmed = history.slice(0, historyPointer + 1);
      const newHistory = [...trimmed, { cv: next, timestamp: Date.now() }].slice(-20);
      const newPointer = newHistory.length - 1;
      set({ cv: next, history: newHistory, historyPointer: newPointer, canUndo: newPointer > 0, canRedo: false });
      if (autosaveTimer) clearTimeout(autosaveTimer);
      set({ isSaving: true });
      autosaveTimer = setTimeout(async () => {
        try { await saveDraft(next); await saveCV(next); set({ isSaving: false, lastSaved: new Date() }); }
        catch { set({ isSaving: false }); }
      }, AUTOSAVE_DEBOUNCE);
    },

    setTheme: (theme) => { get().updateCV((cv) => ({ ...cv, theme })); },
    toggleSection: (key) => { get().updateCV((cv) => ({ ...cv, sectionVisibility: { ...cv.sectionVisibility, [key]: !cv.sectionVisibility[key] } })); },
    undo: () => { const { history, historyPointer } = get(); if (historyPointer <= 0) return; const newPointer = historyPointer - 1; set({ cv: history[newPointer].cv, historyPointer: newPointer, canUndo: newPointer > 0, canRedo: true }); saveDraft(history[newPointer].cv).catch(() => {}); },
    redo: () => { const { history, historyPointer } = get(); if (historyPointer >= history.length - 1) return; const newPointer = historyPointer + 1; set({ cv: history[newPointer].cv, historyPointer: newPointer, canUndo: true, canRedo: newPointer < history.length - 1 }); saveDraft(history[newPointer].cv).catch(() => {}); },
    resetCV: () => { const empty = createEmptyCV(); set({ cv: empty, history: [{ cv: empty, timestamp: Date.now() }], historyPointer: 0, canUndo: false, canRedo: false, lastSaved: null }); saveCV(empty).catch(() => {}); },
    loadSampleCV: () => { import("./cvSchema").then(({ createSampleCV }) => { const sample = createSampleCV(); set({ cv: sample, history: [{ cv: sample, timestamp: Date.now() }], historyPointer: 0, canUndo: false, canRedo: false }); saveCV(sample).catch(() => {}); }); },
  }))
);
