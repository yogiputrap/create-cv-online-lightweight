"use client";

import { useEffect, useState } from "react";
import { useCVStore } from "@/lib/store";
import { BuilderToolbar } from "@/components/builder/BuilderToolbar";
import { EditorPanel } from "@/components/builder/EditorPanel";
import { PreviewPanel } from "@/components/builder/PreviewPanel";
import { CVPreview } from "@/components/preview/CVPreview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";

export function BuilderClient() {
  const { initStore, isLoaded, cv } = useCVStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); initStore(); }, [initStore]);

  if (!mounted || !isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Memuat CV Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex flex-col h-screen overflow-hidden">
        <BuilderToolbar />
        <div className="hidden md:flex flex-1 overflow-hidden">
          <div className="w-[380px] xl:w-[420px] border-r flex flex-col shrink-0 overflow-hidden">
            <EditorPanel />
          </div>
          <div className="flex-1 overflow-hidden">
            <PreviewPanel />
          </div>
        </div>
        <div className="md:hidden flex-1 overflow-hidden">
          <Tabs defaultValue="editor" className="h-full flex flex-col">
            <TabsList className="mx-4 mt-2 shrink-0">
              <TabsTrigger value="editor" className="flex-1">Editor</TabsTrigger>
              <TabsTrigger value="preview" className="flex-1">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="editor" className="flex-1 overflow-hidden mt-0 data-[state=inactive]:hidden"><EditorPanel /></TabsContent>
            <TabsContent value="preview" className="flex-1 overflow-hidden mt-0 data-[state=inactive]:hidden"><PreviewPanel /></TabsContent>
          </Tabs>
        </div>
      </div>
      <div id="cv-print-target" style={{ display: "none" }} aria-hidden="true">
        <CVPreview cv={cv} />
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
