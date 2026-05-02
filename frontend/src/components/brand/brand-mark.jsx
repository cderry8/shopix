import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className, href = "/", size = "default" }) {
  const sm = size === "sm";
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative flex items-center justify-center rounded-xl font-bold tracking-tight text-white shadow-lg shadow-violet-500/20",
          sm ? "h-7 w-7 text-xs" : "h-9 w-9 text-sm",
        )}
        style={{
          background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #10b981 100%)",
        }}
      >
        S
      </span>
      <span
        className={cn(
          "font-semibold tracking-tight bg-linear-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent",
          sm ? "text-sm" : "text-base",
        )}
      >
        Shopix
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="cursor-pointer transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }
  return content;
}
