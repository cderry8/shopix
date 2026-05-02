"use client";

import React from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { Table } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminReviews } from "@/data/admin-mock";

export default function AdminReviewsPage() {
  const [filter, setFilter] = React.useState("all");

  const rows = adminReviews.filter((r) => (filter === "all" ? true : r.status === filter));

  return (
    <AdminShell
      title="Reviews"
      actions={
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "secondary"} onClick={() => setFilter("all")}>
            All
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "secondary"}
            onClick={() => setFilter("pending")}
          >
            Pending
          </Button>
          <Button
            variant={filter === "approved" ? "default" : "secondary"}
            onClick={() => setFilter("approved")}
          >
            Approved
          </Button>
        </div>
      }
    >
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">Moderation</div>
        <div className="mt-2 text-sm text-zinc-400">Approve or remove reviews (placeholders).</div>

        <div className="mt-5">
          <Table
            rowKey={(r) => r.id}
            columns={[
              { key: "productTitle", header: "Product" },
              { key: "rating", header: "Rating" },
              {
                key: "status",
                header: "Status",
                cell: (r) => <Badge variant={r.status === "approved" ? "success" : "warning"}>{r.status}</Badge>,
              },
              { key: "author", header: "Author" },
              {
                key: "comment",
                header: "Comment",
                cell: (r) => <div className="max-w-[520px] text-zinc-300">{r.comment}</div>,
              },
              {
                key: "actions",
                header: "Actions",
                cell: (r) => (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      onClick={() => alert(`Approve ${r.id} (placeholder)`) }
                      disabled={r.status === "approved"}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => alert(`Remove ${r.id} (placeholder)`) }
                    >
                      Remove
                    </Button>
                  </div>
                ),
              },
            ]}
            rows={rows}
          />
        </div>
      </div>
    </AdminShell>
  );
}
