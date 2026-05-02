import React from "react";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export function StatCard({ label, value, hint, className }) {
  return (
    <Card className={cn("p-6", className)}>
      <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
      {hint ? <div className="mt-2 text-sm text-zinc-500">{hint}</div> : null}
    </Card>
  );
}

export function Table({ columns, rows, rowKey, className }) {
  return (
    <div className={cn("overflow-hidden rounded-3xl border border-white/10", className)}>
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-5 py-3 text-xs uppercase tracking-[0.22em] text-zinc-400">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={rowKey(r)} className="border-t border-white/10 hover:bg-white/[0.03]">
              {columns.map((c) => (
                <td key={c.key} className="px-5 py-4 align-top">
                  {typeof c.cell === "function" ? c.cell(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MiniChart({ points = [], className }) {
  const max = Math.max(1, ...points);
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1 || 1)) * 100;
      const y = 100 - (p / max) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <Card className={cn("p-6", className)}>
      <div className="text-sm font-semibold">Revenue trend</div>
      <div className="mt-4">
        <svg viewBox="0 0 100 40" className="h-28 w-full">
          <polyline
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="2"
            points={d}
          />
          <polyline
            fill="none"
            stroke="rgba(124,58,237,0.8)"
            strokeWidth="2"
            points={d}
            opacity="0.7"
          />
        </svg>
      </div>
      <div className="text-xs text-zinc-500">Placeholder SVG chart</div>
    </Card>
  );
}
