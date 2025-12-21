"use client";

import { cn } from "@/lib/utils";

export default function VidyatejLogo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-primary"
        aria-hidden="true"
      >
        {/* Flame */}
        <path d="M12 2C12 2 14 4 14 6C14 8 12 10 12 10C12 10 10 8 10 6C10 4 12 2 12 2Z" />
        <path d="M10.5 5.5C10.5 5.5 11 4.5 12 4.5C13 4.5 13.5 5.5 13.5 5.5" />
        
        {/* Graduation Cap */}
        <path d="M22 10l-10-4-10 4 10 4 10-4z" />
        <path d="M6 12v4c0 1.1.89 2 2 2h8c1.1 0 2-.9 2-2v-4" />

        {/* Brain Icon inside the cap */}
        <path d="M9.5 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
        <path d="M14.5 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
        <path d="M12 12v2.5" />
        <path d="M9.5 12h5" />
        <path d="M9.5 10a2.5 2.5 0 00-2-1.5" />
        <path d="M14.5 10a2.5 2.5 0 012-1.5" />

      </svg>
      {!iconOnly && (
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Vidyatej
        </h1>
      )}
    </div>
  );
}
