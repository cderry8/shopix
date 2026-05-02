"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function Tabs({ value, onValueChange, tabs, className }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tabs.map((t) => (
        <button
          key={t.value}
          type="button"
          onClick={() => onValueChange(t.value)}
          className={cn(
            "h-10 rounded-xl px-4 text-sm font-medium transition border",
            value === t.value
              ? "bg-white text-black border-white"
              : "bg-white/4 text-white border-white/10 hover:bg-white/10",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
