import React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-semibold leading-tight tracking-tight",
        variant === "default" && "border-white/15 bg-white/10 text-zinc-100",
        variant === "category" && "border-white/10 bg-zinc-900/95 text-zinc-200",
        variant === "success" && "border-emerald-400/25 bg-emerald-500/20 text-emerald-100",
        variant === "warning" && "border-amber-400/25 bg-amber-500/20 text-amber-100",
        variant === "danger" && "border-red-400/25 bg-red-500/20 text-red-100",
        variant === "deal" && "border-violet-400/30 bg-violet-500/25 text-violet-100",
        variant === "rating" && "border-white/10 bg-black/50 text-zinc-200",
        className,
      )}
      {...props}
    />
  );
}
