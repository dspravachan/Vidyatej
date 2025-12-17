"use client";

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export default function VidyatejLogo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <Sparkles className="h-8 w-8 text-primary" />
      {!iconOnly && (
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Vidyatej
        </h1>
      )}
    </div>
  );
}
