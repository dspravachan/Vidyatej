"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface VidyatejLoadingProps {
    className?: string;
    text?: string;
}

export default function VidyatejLoading({ className, text = "Loading..." }: VidyatejLoadingProps) {
    return (
        <div className={cn("flex flex-col items-center justify-center min-h-[30vh]", className)}>
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground text-center max-w-sm">
                {text}
            </p>
        </div>
    );
}
