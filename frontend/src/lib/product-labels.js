import { categories } from "@/data/products";

/** Turn API category id/slug into a short shopper-facing label */
export function getCategoryLabel(category) {
  if (!category) return "";
  const id = String(category).toLowerCase().trim();
  const found = categories.find((c) => c.id === id);
  if (found) return found.label;
  return String(category)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}
