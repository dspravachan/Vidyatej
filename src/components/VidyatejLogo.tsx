"use client";

import { cn } from "@/lib/utils";

export default function VidyatejLogo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="outer-glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="70%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                <stop offset="85%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                <stop offset="95%" stopColor="hsl(var(--accent-cyan))" stopOpacity="0.8" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="flame-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop stopColor="hsl(var(--accent-cyan))" />
                <stop offset="1" stopColor="hsl(var(--primary))" />
            </linearGradient>
            <linearGradient id="cap-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop stopColor="#B0B5C0" />
                <stop offset="1" stopColor="#8D97A5" />
            </linearGradient>
            <linearGradient id="book-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop stopColor="#CFD8DC" />
                <stop offset="1" stopColor="#B0BEC5" />
            </linearGradient>
        </defs>

        <circle cx="20" cy="20" r="19.5" fill="url(#outer-glow)" />

        <circle cx="20" cy="20" r="18" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="16" stroke="hsl(var(--primary)/0.5)" strokeWidth="0.5" />

        <path d="M7 29C11 25 14 24 20 24C26 24 29 25 33 29L20 32L7 29Z"
            fill="url(#book-gradient)" />
        <path d="M7 29C11 25 14 24 20 24C26 24 29 25 33 29" stroke="#90A4AE" strokeWidth="0.5"
            fill="none" />
        <path d="M20 24V32" stroke="#90A4AE" strokeWidth="0.5" />

        <path d="M13 24C10 22 8 18 9.5 14C11 10 15 11 15 11" stroke="hsl(var(--primary))" strokeWidth="1.5"
            fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 24C30 22 32 18 30.5 14C29 10 25 11 25 11" stroke="hsl(var(--primary))" strokeWidth="1.5"
            fill="none" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M10 18L20 15L30 18L20 21L10 18Z" fill="url(#cap-gradient)" stroke="#78909C"
            strokeWidth="0.5" />

        <g stroke="hsl(var(--accent-cyan))" strokeWidth="0.8" fill="none">
            <path
                d="M20 16.5C17.5 16.5 16 18 16 20C16 22 17 23 18.5 23H21.5C23 23 24 22 24 20C24 18 22.5 16.5 20 16.5Z" />
            <path d="M20 16.5V23" />
            <path d="M18 18.5C18.5 19 18.5 20 18 20.5" />
            <path d="M22 18.5C21.5 19 21.5 20 22 20.5" />
            <path d="M17 21.5C18 22 19 22 20 21.5" />
        </g>

        <path d="M20 9C21.5 10.5 21.5 12.5 20 14C18.5 12.5 18.5 10.5 20 9Z"
            fill="url(#flame-gradient)" />
        <path d="M20 9L19 7" stroke="hsl(var(--accent-cyan))" strokeWidth="1" strokeLinecap="round" />
        <path d="M20 9L21 7" stroke="hsl(var(--accent-cyan))" strokeWidth="1" strokeLinecap="round" />
        <path d="M20 9L18 8" stroke="hsl(var(--accent-cyan))" strokeWidth="1" strokeLinecap="round" />
        <path d="M20 9L22 8" stroke="hsl(var(--accent-cyan))" strokeWidth="1" strokeLinecap="round" />
      </svg>
      {!iconOnly && (
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Vidyatej
        </h1>
      )}
    </div>
  );
}
