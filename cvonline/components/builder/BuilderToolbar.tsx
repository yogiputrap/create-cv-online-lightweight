"use client";

import { useCVStore } from "@/lib/store";
import { exportCVJson, importCVJson } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Download, Upload, RefreshCw, Printer, Undo2, Redo2, FlaskConical, CheckCircle2, Loader2 } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

export function BuilderToolbar() {
  const { cv, isSaving, lastSaved, canUndo, canRedo, undo, redo, resetCV, loadSampleCV, forceSave, updateCV } = useCVStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrint = () => window.print();
  const handleExportJSON = () => { exportCVJson(cv); toast.success("CV berhasil diekspor"); };
  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { const imported = await importCVJson(file); updateCV(() => imported); toast.success("CV berhasil diimpor"); } catch (err) { toast.error((err as Error).message); }
    e.target.value = "";
  };
  const handleReset = () => { if (confirm("Reset CV?")) { resetCV(); toast.info("CV direset"); } };
  const handleSampleData = () => { if (confirm("Isi data contoh?")) { loadSampleCV(); toast.success("Data contoh dimuat"); } };
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => updateCV((c) => ({ ...c, title: e.target.value }));

  const timeSince = lastSaved ? new Intl.RelativeTimeFormat("id", { numeric: "auto" }).format(-Math.round((Date.now() - lastSaved.getTime()) / 60000), "minute") : null;

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b bg-background/95 backdrop-blur sticky top-0 z-30 flex-wrap print:hidden">
      <input type="text" value={cv.title} onChange={handleTitleChange} className="text-sm font-medium bg-transparent border-none outline-none min-w-0 flex-1 max-w-[160px] truncate" placeholder="Judul CV" />
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        {isSaving ? <><Loader2 className="h-3 w-3 animate-spin" /><span>Menyimpan...</span></> : lastSaved ? <><CheckCircle2 className="h-3 w-3 text-green-500" /><span className="hidden sm:inline">Tersimpan {timeSince}</span></> : null}
      </div>
      <div className="flex items-center gap-1 ml-auto">
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={undo} disabled={!canUndo}><Undo2 className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Undo</TooltipContent></Tooltip>
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={redo} disabled={!canRedo}><Redo2 className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Redo</TooltipContent></Tooltip>
        <div className="w-px h-5 bg-border mx-1" />
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={handleSampleData}><FlaskConical className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Data Contoh</TooltipContent></Tooltip>
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={handleReset}><RefreshCw className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Reset</TooltipContent></Tooltip>
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => fileInputRef.current?.click()}><Upload className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Import JSON</TooltipContent></Tooltip>
        <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImportJSON} />
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8" onClick={handleExportJSON}><Download className="h-3.5 w-3.5" /></Button></TooltipTrigger><TooltipContent>Export JSON</TooltipContent></Tooltip>
        <div className="w-px h-5 bg-border mx-1" />
        <Button size="sm" onClick={handlePrint} className="h-8 gap-1.5"><Printer className="h-3.5 w-3.5" /><span className="hidden sm:inline">Download PDF</span></Button>
      </div>
    </div>
  );
}
