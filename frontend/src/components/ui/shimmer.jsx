import React from "react";
import { cn } from "@/lib/utils";

export function Shimmer({ className, ...props }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-linear-to-r from-zinc-800 via-zinc-700 to-zinc-800 bg-size-[200%_100%] animate-shimmer",
        className
      )}
      {...props}
    />
  );
}

export function ProductCardShimmer() {
  return (
    <div className="overflow-hidden">
      {/* Image shimmer */}
      <div className="relative aspect-3/4 overflow-hidden">
        <Shimmer className="w-full h-full" />
      </div>

      {/* Content shimmer */}
      <div className="p-5 space-y-3">
        {/* Category/variant shimmer */}
        <Shimmer className="h-4 w-20" />
        
        {/* Title shimmer */}
        <Shimmer className="h-5 w-full" />
        <Shimmer className="h-5 w-3/4" />

        {/* Price shimmer */}
        <div className="flex items-baseline gap-2">
          <Shimmer className="h-6 w-16" />
          <Shimmer className="h-4 w-12" />
        </div>

        {/* Stock shimmer */}
        <Shimmer className="h-3 w-20" />
      </div>
    </div>
  );
}
