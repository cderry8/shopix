import { products } from "@/data/products";

export const adminStats = {
  totalSales: 184320,
  ordersToday: 42,
  revenue: 58340,
  totalCustomers: 12940,
};

export const adminBestSellers = [
  { productId: "rd-recover-01", units: 1240, revenue: 246760 },
  { productId: "pp-proj-01", units: 620, revenue: 216380 },
  { productId: "sr-bands-01", units: 980, revenue: 126420 },
];

export const adminOrders = Array.from({ length: 18 }).map((_, i) => {
  const seed = 10000 + i;
  const status = ["processing", "packed", "shipped", "delivered"][i % 4];
  const total = [89, 129, 199, 349, 69][i % 5] + (i % 3) * 20;

  return {
    id: `SX-${seed}`,
    customer: ["Mina A.", "Adrian K.", "Sofia L.", "Noah R.", "Hana S."][i % 5],
    email: ["mina@domain.com", "adrian@domain.com", "sofia@domain.com", "noah@domain.com", "hana@domain.com"][
      i % 5
    ],
    status,
    total,
    items: 1 + (i % 4),
    createdAt: new Date(Date.now() - i * 36e5).toISOString(),
    tracking: status === "shipped" || status === "delivered" ? "TBA" : "—",
  };
});

export const adminCustomers = Array.from({ length: 12 }).map((_, i) => {
  const spend = 80 + i * 37;
  return {
    id: `C-${9000 + i}`,
    name: ["Mina", "Adrian", "Sofia", "Noah", "Hana", "Yara"][i % 6],
    email: ["mina", "adrian", "sofia", "noah", "hana", "yara"][i % 6] + "@domain.com",
    orders: 1 + (i % 8),
    spend,
    joinedAt: new Date(Date.now() - i * 864e5).toISOString(),
  };
});

export const adminReviews = products.flatMap((p, idx) => {
  return Array.from({ length: idx % 3 }).map((_, i) => ({
    id: `${p.id}-r${i}`,
    productId: p.id,
    productTitle: p.title,
    rating: 4 + ((i + idx) % 2),
    status: i % 2 === 0 ? "pending" : "approved",
    author: ["Verified Buyer", "Pro user", "Coach", "Runner"][i % 4],
    comment: "Premium feel, clean design, and actually useful in my daily routine.",
    createdAt: new Date(Date.now() - (idx * 3 + i) * 72e5).toISOString(),
  }));
});

export function getAdminProductRows() {
  return products.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    price: p.price,
    stock: p.stock,
    status: p.stock > 0 ? "active" : "draft",
  }));
}
