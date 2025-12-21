"use client";

import { cn } from "@/lib/utils";

export default function VidyatejLogo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        className="h-8 w-8 text-primary"
        aria-hidden="true"
      >
        <g transform="translate(100,100) rotate(225)">
          {/* Pencil Body - uses currentColor */}
          <g fill="none" stroke="currentColor" strokeWidth="15">
            <circle r="64" strokeDasharray="402.12" strokeDashoffset="402" transform="rotate(-90)" />
          </g>
          {/* Eraser part */}
          <g transform="rotate(-90) translate(49,0)">
              <g fill="currentColor">
                  {/* The main eraser body part that should take the theme color */}
                  <rect height="30" width="30" ry="5" rx="5" fill="currentColor" opacity="0.75"></rect>
                  {/* Metal part - stays a neutral gray */}
                  <rect height="20" width="30" fill="hsl(223,10%,90%)"></rect>
                  <rect height="20" width="15" fill="hsl(223,10%,70%)"></rect>
              </g>
          </g>
          {/* Pencil Point */}
          <g transform="rotate(-90) translate(49,-30)">
              {/* Wooden part - can be a lighter shade of the theme color */}
              <polygon points="15 0,30 30,0 30" fill="currentColor" opacity="0.5"></polygon>
              {/* Graphite tip - stays black */}
              <polygon points="15 0,20 10,10 10" fill="hsl(223,10%,10%)"></polygon>
          </g>
        </g>
      </svg>
      {!iconOnly && (
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Vidyatej
        </h1>
      )}
    </div>
  );
}
