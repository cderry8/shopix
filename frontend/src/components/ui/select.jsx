import React from "react";
import { cn } from "@/lib/utils";
import { IconChevronDown } from "@/components/icons/icons";

export function Select({ className, id, ...props }) {
  return (
    <div className="relative w-full">
      <select
        id={id}
        className={cn(
          "h-12 w-full cursor-pointer appearance-none rounded-xl border border-white/15 bg-zinc-950/80 pl-4 pr-11 text-sm text-white shadow-inner shadow-black/20 outline-none transition",
          "hover:border-white/25 hover:bg-zinc-950",
          "focus:border-violet-400/50 focus:ring-2 focus:ring-violet-500/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "[&>option]:bg-zinc-900 [&>option]:text-white",
          className,
        )}
        {...props}
      />
      <IconChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
        aria-hidden
      />
    </div>
  );
}
