import React from "react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "default",
  size = "md",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? "span" : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        variant === "default" &&
          "bg-linear-to-r from-violet-600 via-violet-500 to-cyan-500 text-white shadow-md shadow-violet-500/25 hover:brightness-110 border border-white/10",
        variant === "secondary" &&
          "bg-white/10 text-white hover:bg-white/15 border border-white/10",
        variant === "ghost" &&
          "bg-transparent text-white hover:bg-white/10",
        variant === "destructive" &&
          "bg-red-500/90 text-white hover:bg-red-500",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-11 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        className,
      )}
      {...props}
    />
  );
}
