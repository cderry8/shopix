export const categories = [
  {
    id: "tech",
    label: "Tech Gadgets",
    description: "Everyday devices refined for speed and clarity.",
  },
  {
    id: "fitness",
    label: "Fitness Gear",
    description: "Smart training equipment engineered for performance.",
  },
  {
    id: "recovery",
    label: "Recovery",
    description: "Precision tools to reset faster and train harder.",
  },
];

export const products = [
  {
    id: "sr-bands-01",
    slug: "smart-resistance-bands",
    title: "Smart Resistance Bands",
    subtitle: "Adaptive tension + rep tracking",
    category: "fitness",
    price: 129.0,
    compareAtPrice: 159.0,
    rating: 4.7,
    reviewsCount: 328,
    stock: 42,
    badges: ["New"],
    images: ["/products/bands-1.svg", "/products/bands-2.svg", "/products/bands-3.svg"],
    description:
      "Precision-tuned resistance with integrated motion tracking. Train anywhere with real-time feedback and progressive programs.",
    features: [
      "Adaptive tension mapping",
      "Rep + tempo tracking",
      "Silent, travel-ready design",
      "App-ready sensor module (placeholder)",
    ],
    specs: {
      Weight: "0.8 kg",
      Material: "Braided elastomer + anodized aluminum",
      Connectivity: "Bluetooth (placeholder)",
      Battery: "Up to 14 days (placeholder)",
    },
    faqs: [
      {
        q: "Does it work without the app?",
        a: "Yes. You can train normally; the smart features are optional.",
      },
      {
        q: "Is the tension adjustable?",
        a: "Yes. Swap bands or use the tension dial (model dependent).",
      },
    ],
  },
  {
    id: "sj-rope-01",
    slug: "smart-jump-rope",
    title: "Smart Jump Rope",
    subtitle: "RPM sensing + interval modes",
    category: "fitness",
    price: 89.0,
    compareAtPrice: 109.0,
    rating: 4.6,
    reviewsCount: 212,
    stock: 18,
    badges: ["Popular"],
    images: ["/products/rope-1.svg", "/products/rope-2.svg"],
    description:
      "Balanced handles with precision rotation and on-handle metrics. Track sessions, intervals, and progress with a minimalist display.",
    features: [
      "High-precision bearings",
      "Interval presets",
      "Handle display",
      "Durable coated cable",
    ],
    specs: {
      Weight: "0.35 kg",
      Cable: "3m adjustable",
      Display: "LED (placeholder)",
      Battery: "USB-C (placeholder)",
    },
    faqs: [
      { q: "Can I replace the cable?", a: "Yes, standard replacement cable supported." },
    ],
  },
  {
    id: "pp-proj-01",
    slug: "portable-projector",
    title: "Portable Projector",
    subtitle: "Crisp cinema anywhere",
    category: "tech",
    price: 349.0,
    compareAtPrice: 399.0,
    rating: 4.5,
    reviewsCount: 504,
    stock: 9,
    badges: ["Limited"],
    images: [
      "/products/projector-1.svg",
      "/products/projector-2.svg",
      "/products/projector-3.svg",
    ],
    description:
      "A compact, high-contrast projector designed for fast setup and clean audio. Perfect for travel, studios, and modern living rooms.",
    features: [
      "Auto keystone (placeholder)",
      "Low-latency mode (placeholder)",
      "Built-in speakers",
      "Minimal IO footprint",
    ],
    specs: {
      Resolution: "1080p (placeholder)",
      Brightness: "800 ANSI (placeholder)",
      Ports: "USB‑C, HDMI (placeholder)",
      Audio: "2x 5W (placeholder)",
    },
    faqs: [
      {
        q: "Does it support streaming apps?",
        a: "App support depends on your input device. HDMI recommended.",
      },
    ],
  },
  {
    id: "pt-trainer-01",
    slug: "posture-trainer",
    title: "Posture Trainer",
    subtitle: "Haptic guidance, all day",
    category: "recovery",
    price: 79.0,
    compareAtPrice: 99.0,
    rating: 4.4,
    reviewsCount: 186,
    stock: 27,
    badges: [],
    images: ["/products/posture-1.svg", "/products/posture-2.svg"],
    description:
      "A lightweight wearable that gently nudges you back to alignment. Built for long workdays, deep focus, and better breathing.",
    features: [
      "Haptic posture cues",
      "Comfort-fit strap",
      "Quiet operation",
      "All-day battery (placeholder)",
    ],
    specs: {
      Weight: "0.12 kg",
      Fit: "Adjustable",
      Battery: "Up to 10 days (placeholder)",
      Charging: "USB‑C (placeholder)",
    },
    faqs: [
      {
        q: "Is it comfortable under clothing?",
        a: "Yes—low profile with soft-touch materials.",
      },
    ],
  },
  {
    id: "rd-recover-01",
    slug: "recovery-device",
    title: "Recovery Device",
    subtitle: "Targeted percussive therapy",
    category: "recovery",
    price: 199.0,
    compareAtPrice: 249.0,
    rating: 4.8,
    reviewsCount: 741,
    stock: 14,
    badges: ["Best Seller"],
    images: ["/products/recovery-1.svg", "/products/recovery-2.svg"],
    description:
      "Precision power with quiet motors and ergonomic grip. Speed profiles tuned for warmups, recovery, and deep tissue work.",
    features: [
      "Quiet motor",
      "4 speed profiles",
      "Interchangeable heads",
      "Travel case included",
    ],
    specs: {
      Speed: "1200–3200 RPM (placeholder)",
      Noise: "< 45 dB (placeholder)",
      Battery: "Up to 8 hours (placeholder)",
      Charging: "USB‑C (placeholder)",
    },
    faqs: [
      {
        q: "Is it safe to use daily?",
        a: "Yes, follow the included guidance and avoid sensitive areas.",
      },
    ],
  },
  {
    id: "cs-dock-01",
    slug: "charging-station",
    title: "Charging Station",
    subtitle: "Desk-grade power, simplified",
    category: "tech",
    price: 69.0,
    compareAtPrice: 89.0,
    rating: 4.6,
    reviewsCount: 392,
    stock: 58,
    badges: [],
    images: ["/products/dock-1.svg", "/products/dock-2.svg"],
    description:
      "A compact, high-output desk dock designed for minimal cable clutter. Charge multiple devices with intelligent power routing.",
    features: [
      "Multi-device charging",
      "Overheat protection (placeholder)",
      "Braided cable included (placeholder)",
      "Soft LED indicator",
    ],
    specs: {
      Output: "100W max (placeholder)",
      Ports: "USB‑C x2, USB‑A x1 (placeholder)",
      Material: "Anodized aluminum",
      Safety: "Surge + temp protection (placeholder)",
    },
    faqs: [
      {
        q: "Will it fast-charge my phone?",
        a: "Yes, when paired with a compatible cable and device.",
      },
    ],
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
