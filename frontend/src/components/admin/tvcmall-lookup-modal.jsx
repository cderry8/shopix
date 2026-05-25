"use client";

import { useRef, useState } from "react";
import { getApiBase, getAuthHeaders } from "@/lib/api";

const IMAGE_PREFIX = "https://img.tvc-mall.com";

// ── Icons ──────────────────────────────────────────────────────────
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
  </svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const UploadIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);
const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);
const ChevronIcon = ({ open }) => (
  <svg className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);
const ArrowLeftIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);
const ExternalIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.965-.272-.099-.47-.148-.669.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.526 5.845L.057 23.885l6.21-1.63A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.81 9.81 0 01-5.007-1.374l-.36-.213-3.685.968.983-3.595-.234-.369A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
  </svg>
);
const StarIcon = ({ filled }) => (
  <svg className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-zinc-600"}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>
);
const WarningIcon = () => (
  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
  </svg>
);
const TrashIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);
const StarOutlineIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);
const ImgPlaceholder = () => (
  <svg className="w-10 h-10 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
  </svg>
);
// ──────────────────────────────────────────────────────────────────

function Section({ title, badge, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-zinc-800 overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-zinc-800/80 hover:bg-zinc-800 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-zinc-200">{title}</span>
          {badge && <span className="px-2 py-0.5 rounded-full text-xs bg-zinc-700 text-zinc-400 border border-zinc-600">{badge}</span>}
        </div>
        <ChevronIcon open={open} />
      </button>
      {open && <div className="p-5 bg-zinc-900/60">{children}</div>}
    </div>
  );
}

function InfoRow({ label, value, mono = false }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-zinc-800/60 last:border-b-0">
      <span className="text-sm text-zinc-500 shrink-0 w-40">{label}</span>
      <span className={`text-sm text-zinc-200 text-right break-all ${mono ? "font-mono" : ""}`}>{String(value)}</span>
    </div>
  );
}

function StockBadge({ status }) {
  const map = {
    1: { label: "In Stock",     cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    2: { label: "In Stock",     cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    3: { label: "Low Stock",    cls: "bg-yellow-500/15  text-yellow-400  border-yellow-500/30"  },
    4: { label: "Out of Stock", cls: "bg-red-500/15     text-red-400     border-red-500/30"     },
    5: { label: "Pre-order",    cls: "bg-blue-500/15    text-blue-400    border-blue-500/30"    },
  };
  const { label, cls } = map[status] ?? { label: `Status ${status}`, cls: "bg-zinc-700 text-zinc-300 border-zinc-600" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {label}
    </span>
  );
}

function LogisticWarning({ tags }) {
  if (!tags) return null;
  const labels = {
    NonreplaceableBattery: "Contains non-replaceable battery — may restrict certain shipping methods",
    DangerousGoods: "Classified as dangerous goods — restricted shipping",
    Liquid: "Contains liquid — restricted shipping",
  };
  const parts = tags.split(",").map(t => t.trim());
  return (
    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-sm text-orange-300">
      <WarningIcon />
      <div>
        <div className="font-semibold mb-0.5">Shipping Restriction</div>
        {parts.map(t => <div key={t} className="text-xs text-orange-300/80">{labels[t] ?? t}</div>)}
      </div>
    </div>
  );
}

// ── Field wrappers for the editor ─────────────────────────────────
function FieldLabel({ children, hint }) {
  return (
    <div className="mb-1.5">
      <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{children}</label>
      {hint && <p className="text-xs text-zinc-600 mt-0.5">{hint}</p>}
    </div>
  );
}

const inputCls = "w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all";
const textareaCls = `${inputCls} resize-none`;

// ──────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ──────────────────────────────────────────────────────────────────
export function TVCMallLookupModal({ onClose }) {
  // ── Lookup state ────────────────────────────────────────────
  const [itemNo, setItemNo]               = useState("");
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState("");
  const [product, setProduct]             = useState(null);
  const [priceList, setPriceList]         = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageTab, setImageTab]           = useState("product");
  const [selectedVariant, setSelectedVariant] = useState(null);

  // ── View mode: "preview" | "edit" ───────────────────────────
  const [mode, setMode] = useState("preview");

  // ── Editor state ────────────────────────────────────────────
  const [editTitle, setEditTitle]           = useState("");
  const [editSku, setEditSku]               = useState("");
  const [editPrice, setEditPrice]           = useState("");
  const [editComparePrice, setEditComparePrice] = useState("");
  const [editStock, setEditStock]           = useState("");
  const [editStatus, setEditStatus]         = useState("active");
  const [editCategory, setEditCategory]     = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editTags, setEditTags]             = useState("");
  const [editWeight, setEditWeight]         = useState("");
  const [editImages, setEditImages]         = useState([]); // [{url, isMain, file?, preview?}]
  const [importing, setImporting]           = useState(false);
  const [importStatus, setImportStatus]     = useState(null); // {type, message}

  const fileInputRef = useRef(null);

  const imgUrl = (path) => (path ? `${IMAGE_PREFIX}${path}` : null);

  const allProductImages = product?.Images?.ProductImages ?? [];
  const allSpecialImages = product?.Images?.SpecialImages  ?? [];
  const activeImages     = imageTab === "product" ? allProductImages : allSpecialImages;
  const currentImg       = activeImages[selectedImage]?.Url ? imgUrl(activeImages[selectedImage].Url) : null;

  // ── Lookup ───────────────────────────────────────────────────
  const handleLookup = async () => {
    const trimmed = itemNo.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    setProduct(null);
    setPriceList([]);
    setSelectedImage(0);
    setImageTab("product");
    setSelectedVariant(null);
    setMode("preview");

    try {
      const res  = await fetch(`${getApiBase()}/admin/products/tvcmall/detail?itemNo=${encodeURIComponent(trimmed)}`, {
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      if (data.success && data.detail) {
        setProduct(data.detail);
        setPriceList(data.priceList ?? []);
      } else {
        setError(data.message || "Product not found. Check the Item No. and try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Enter edit mode — pre-fill from product ──────────────────
  const enterEditMode = () => {
    if (!product) return;
    const src = selectedVariant || product;
    setEditTitle(product.Title ?? "");
    setEditSku(src.SKU ?? product.SKU ?? "");
    setEditPrice(String(product.DiscountedPrice ?? product.Price ?? ""));
    setEditComparePrice(product.DiscountRate < 1 ? String(product.Price ?? "") : "");
    setEditStock(product.StockStatus === 4 ? "0" : "10");
    setEditStatus("active");
    setEditCategory(product.CatalogName ?? "");
    setEditDescription(product.Description ?? "");
    setEditTags("");
    setEditWeight(product.Properties?.["Gross Weight"] ?? "");
    // Seed images from product
    const imgs = allProductImages.map((img, i) => ({
      id: `tvc-${i}`,
      url: imgUrl(img.Url),
      isMain: i === 0,
      file: null,
      preview: null,
    }));
    setEditImages(imgs);
    setMode("edit");
  };

  // ── Image management ─────────────────────────────────────────
  const handleAddImages = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const newImgs = files.map(file => ({
      id: `local-${Date.now()}-${Math.random()}`,
      url: null,
      isMain: false,
      file,
      preview: URL.createObjectURL(file),
    }));
    setEditImages(prev => {
      const updated = [...prev, ...newImgs];
      // if no main yet, make first item main
      if (!updated.some(i => i.isMain)) updated[0].isMain = true;
      return updated;
    });
    e.target.value = "";
  };

  const removeImage = (id) => {
    setEditImages(prev => {
      const filtered = prev.filter(i => i.id !== id);
      // if we removed the main, promote the first remaining
      const wasMain = prev.find(i => i.id === id)?.isMain;
      if (wasMain && filtered.length > 0) filtered[0].isMain = true;
      return filtered;
    });
  };

  const setMainImage = (id) => {
    setEditImages(prev => prev.map(i => ({ ...i, isMain: i.id === id })));
  };

  const moveImage = (id, dir) => {
    setEditImages(prev => {
      const idx = prev.findIndex(i => i.id === id);
      if (idx < 0) return prev;
      const next = [...prev];
      const swapIdx = idx + dir;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  };

  // ── Final import ─────────────────────────────────────────────
  const handleImport = async () => {
    setImporting(true);
    try {
      const mainImg  = editImages.find(i => i.isMain);
      const mainUrl  = mainImg?.preview ?? mainImg?.url ?? null;
      const allUrls  = editImages.map(i => i.preview ?? i.url).filter(Boolean);

      const sell = parseFloat(editPrice) || 0;
      let listFromCompare = parseFloat(editComparePrice);
      if (!Number.isFinite(listFromCompare) || listFromCompare <= sell) {
        listFromCompare = Number(product.Price) || 0;
      }
      const listPrice = listFromCompare > sell ? listFromCompare : sell;
      const tierPrices = Array.isArray(priceList)
        ? priceList.map((t) => Number(t.UnitPrice)).filter((n) => Number.isFinite(n) && n > 0)
        : [];
      const supplierUnit = tierPrices.length ? Math.min(...tierPrices) : (Number(product.DiscountedPrice) || Number(product.Price) || 0);
      const promoFromTiers = tierPrices.length >= 2 ? "Buy more, save more" : "";
      const promoFromDiscount = listPrice > sell ? "Deal" : "";

      // Map frontend data to backend controller expectations
      const mapped = {
        // identifiers
        tvcItemNo: product.SKU,
        sku: editSku || selectedVariant?.SKU || product.SKU,

        // core
        title: editTitle,
        description: editDescription,
        category: editCategory,
        brand: product.Brand?.name,

        // pricing (list price vs your sale price; supplier cost for profit in admin)
        price: listPrice,
        discountedPrice: sell,
        compareAtPrice: listPrice > sell ? listPrice : undefined,
        supplierCost: supplierUnit,
        promoBadge: [promoFromTiers, promoFromDiscount].filter(Boolean).join(" · ") || undefined,
        priceTiers: Array.isArray(priceList)
          ? priceList.filter(Boolean).map(tier => ({
                minimumQuantity: tier.MinimumQuantity ?? tier.MinimumOrderQuantity,
                unitPrice: tier.UnitPrice,
                invalid: tier.Invalid ?? false,
                currentInterval: tier.CurrentInterval ?? false,
              }))
          : [],

        // inventory
        stock: parseInt(editStock) || 0,
        stockStatus: product.StockStatus,
        minimumOrderQuantity: product.MinimumOrderQuantity,
        leadTime: product.LeadTime,
        warehouse: product.Warehouse || [],

        // status
        status: editStatus,

        // media
        mainImage: mainUrl,
        images: allUrls.map(url => ({ url })),
        specialImages: allSpecialImages.map(img => ({ url: imgUrl(img.Url) })),

        // variants
        variants: Array.isArray(product?.Spu?.Items)
          ? product.Spu.Items.filter(Boolean).map(v => ({
              sku: v.SKU ?? v.Sku,
              variant: v.Attributes ? Object.values(v.Attributes).join(" / ") : v.SKU,
              attributes: v.Attributes ?? {},
              image: v.Image ? `https://img.tvc-mall.com${v.Image}` : null,
              stockStatus: v.StockStatus ?? null,
              isDefault: v.IsDefault ?? false,
              tvcmallUrl: v.Url ? `https://www.tvcmall.com${v.Url}` : null,
            }))
          : [],

        // dimensions
        dimensions: {
          length: product.Properties?.Length,
          width: product.Properties?.Width,
          height: product.Properties?.Height
        },
        packageDimensions: {
          length: product.Properties?.["Package Length"],
          width: product.Properties?.["Package Width"],
          height: product.Properties?.["Package Height"]
        },

        // shipping
        grossWeight: editWeight || product.Properties?.["Gross Weight"],
        volumeWeight: product.Properties?.["Volume Weight"],
        logisticsTags: product.LogisticsTags,
        customsCode: product.Properties?.["Customs Code"],
        allowSaleCountries: product.AllowSaleCountrys || [],

        // specs
        specifications: product.Specifications,

        // package & compatibility
        packageList: product.PackageList ?? [],
        applicables: (product.Applicables ?? []).filter(Boolean).map(a => ({ displayName: a.DisplayName })),

        // flags
        isFreeSample: product.IsFreeSample === 1,
        hasRetailPackaging: product.Properties?.["With Retail Packaging"] === "Yes",
        certificate: product.Properties?.Certificate ?? null,
        tvcmallUrl: product.Url ? `https://www.tvcmall.com${product.Url}` : null,

        // engagement
        rating: product.Rate ?? null,
        reviews: product.Reviews ?? 0,
        coupons: product.Coupons ?? [],

        // supplier & seo
        contactor: product.Contactor,
        seo: product.Seo,
      };

      const response = await fetch(`${getApiBase()}/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(mapped),
      });

      const result = await response.json();

      if (result.success) {
        // Show success message
        setImportStatus({
          type: 'success',
          message: `✅ Product imported successfully!\n\n"${editTitle}" has been added to your database.`
        });
        // Auto close after success
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        // Show error message from backend
        setImportStatus({
          type: 'error',
          message: `❌ Import failed: ${result.message || 'Unknown error occurred'}`
        });
      }
    } catch (error) {
      console.error('Import error:', error);
      setImportStatus({
        type: 'error',
        message: `❌ Import failed: ${error.message || 'Network error occurred'}`
      });
    } finally {
      setImporting(false);
    }
  };

  const displayPrice = product
    ? `$${Number(product.DiscountedPrice ?? product.Price).toFixed(2)}`
    : null;

  // ────────────────────────────────────────────────────────────
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-xl" onClick={onClose} />

      <div className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden">

        {/* ── HEADER ── */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-3">
            {mode === "edit" && (
              <button
                onClick={() => setMode("preview")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors border border-zinc-700"
              >
                <ArrowLeftIcon />
                Back
              </button>
            )}
            <div>
              <h2 className="text-lg font-semibold text-white tracking-tight">
                {mode === "edit" ? "Edit Before Import" : "TVCMALL Product Lookup"}
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                {mode === "edit"
                  ? "Customize product details before adding to your store"
                  : "Import products by Item No. from TVCMALL catalog"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Step indicator */}
            {product && (
              <div className="flex items-center gap-1.5 mr-2">
                <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border transition-all ${mode === "preview" ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" : "bg-zinc-800 border-zinc-700 text-zinc-500"}`}>
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${mode === "preview" ? "bg-emerald-500 text-white" : "bg-zinc-700 text-zinc-400"}`}>1</span>
                  Review
                </div>
                <div className="w-4 h-px bg-zinc-700" />
                <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border transition-all ${mode === "edit" ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" : "bg-zinc-800 border-zinc-700 text-zinc-500"}`}>
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${mode === "edit" ? "bg-emerald-500 text-white" : "bg-zinc-700 text-zinc-400"}`}>2</span>
                  Edit & Import
                </div>
              </div>
            )}
            <button onClick={onClose} className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* ── SEARCH BAR (only in preview mode) ── */}
        {mode === "preview" && (
          <div className="px-7 py-4 border-b border-zinc-800 shrink-0 space-y-3">
            <div className="flex gap-3">
              <input
                value={itemNo}
                onChange={e => setItemNo(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLookup()}
                placeholder="Paste Item No. e.g. 6804000889A"
                className="flex-1 h-11 px-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all"
              />
              <button
                onClick={handleLookup}
                disabled={loading}
                className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-medium flex items-center gap-2 transition-colors"
              >
                {loading
                  ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Looking up…</span></>
                  : <><SearchIcon /><span>Lookup</span></>}
              </button>
            </div>
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                <span className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center text-xs shrink-0">!</span>
                {error}
              </div>
            )}
          </div>
        )}

        {/* ── BODY ── */}
        <div className="flex-1 overflow-y-auto">

          {/* Empty / Loading states */}
          {mode === "preview" && !loading && !product && !error && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center mb-4 text-zinc-500"><SearchIcon /></div>
              <p className="text-white font-medium">Lookup a TVCMALL Product</p>
              <p className="text-zinc-500 text-sm mt-1">Enter an Item No. above to see all product details.</p>
            </div>
          )}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-10 h-10 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
              <p className="text-white font-medium">Fetching product…</p>
              <p className="text-zinc-500 text-sm mt-1">Contacting TVCMALL catalog</p>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════
              PREVIEW MODE
          ══════════════════════════════════════════════════════ */}
          {mode === "preview" && product && !loading && (
            <div className="p-7 space-y-5">
              <LogisticWarning tags={product.LogisticsTags} />

              {/* TOP ROW */}
              <div className="flex gap-7">
                {/* Images */}
                <div className="w-72 shrink-0 space-y-2">
                  {allSpecialImages.length > 0 && (
                    <div className="flex rounded-lg overflow-hidden border border-zinc-700 text-xs font-medium">
                      {[
                        { key: "product", label: `Product (${allProductImages.length})` },
                        { key: "special", label: `Scene (${allSpecialImages.length})` },
                      ].map(tab => (
                        <button key={tab.key} onClick={() => { setImageTab(tab.key); setSelectedImage(0); }}
                          className={`flex-1 py-1.5 transition-colors ${imageTab === tab.key ? "bg-emerald-600 text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}>
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="w-full aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center relative">
                    {currentImg && (
                      <img key={currentImg} src={currentImg} alt={product.Title} className="w-full h-full object-cover"
                        onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.querySelector(".fallback-div").style.display = "flex"; }} />
                    )}
                    <div className="fallback-div absolute inset-0 items-center justify-center" style={{ display: currentImg ? "none" : "flex" }}>
                      <ImgPlaceholder />
                    </div>
                    {activeImages.length > 0 && (
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-xs pointer-events-none">
                        {selectedImage + 1} / {activeImages.length}
                      </div>
                    )}
                  </div>
                  {activeImages.length > 1 && (
                    <div className="grid grid-cols-5 gap-1.5">
                      {activeImages.map((img, i) => (
                        <button key={i} onClick={() => setSelectedImage(i)}
                          className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === i ? "border-emerald-500 opacity-100" : "border-zinc-700 opacity-50 hover:opacity-90"}`}>
                          <img src={imgUrl(img.Url)} alt="" className="w-full h-full object-cover" onError={e => { e.currentTarget.style.opacity = "0.1"; }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-4">
                  <h3 className="text-base font-semibold text-white leading-snug">{product.Title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <StockBadge status={product.StockStatus} />
                    {product.CatalogName && <span className="px-2.5 py-0.5 rounded-full text-xs border bg-zinc-800 border-zinc-700 text-zinc-300">{product.CatalogName}</span>}
                    {product.Brand?.name && product.Brand.name !== "N/A" && <span className="px-2.5 py-0.5 rounded-full text-xs border bg-zinc-800 border-zinc-700 text-zinc-300">{product.Brand.name}</span>}
                    {product.Properties?.Certificate && <span className="px-2.5 py-0.5 rounded-full text-xs border bg-blue-500/15 border-blue-500/30 text-blue-400">{product.Properties.Certificate}</span>}
                    {product.IsFreeSample === 1 && <span className="px-2.5 py-0.5 rounded-full text-xs border bg-purple-500/15 border-purple-500/30 text-purple-400">Free Sample</span>}
                    {product.Properties?.["With Retail Packaging"] === "Yes" && <span className="px-2.5 py-0.5 rounded-full text-xs border bg-teal-500/15 border-teal-500/30 text-teal-400">Retail Packaging</span>}
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-emerald-400">{displayPrice}</div>
                    {product.DiscountRate < 1 && <div className="text-sm text-zinc-500 line-through mt-0.5">${Number(product.Price).toFixed(2)}</div>}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Item No.", value: product.SKU, mono: true },
                      { label: "Lead Time", value: product.LeadTime },
                      { label: "Min. Order", value: product.MinimumOrderQuantity != null ? `${product.MinimumOrderQuantity} unit${product.MinimumOrderQuantity !== 1 ? "s" : ""}` : null },
                      { label: "Currency", value: product.CurrencyCode },
                      { label: "Gross Weight", value: product.Properties?.["Gross Weight"] },
                      { label: "Dimensions", value: product.Properties?.Length ? `${product.Properties.Length} × ${product.Properties.Width} × ${product.Properties.Height} cm` : null },
                      { label: "Packaging", value: product.Properties?.["Packaging Type"] },
                      { label: "User Manual", value: product.Properties?.["User Manual (Language)"] },
                    ].filter(r => r.value).map(r => (
                      <div key={r.label} className="p-2.5 rounded-xl bg-zinc-800/70 border border-zinc-800">
                        <div className="text-zinc-500 text-xs mb-0.5">{r.label}</div>
                        <div className={`text-white text-sm font-medium ${r.mono ? "font-mono" : ""}`}>{r.value}</div>
                      </div>
                    ))}
                  </div>
                  {(product.Rate > 0 || product.Reviews > 0 || product.Questions > 0) && (
                    <div className="flex items-center gap-2.5">
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= Math.round(product.Rate ?? 0)} />)}</div>
                      <span className="text-sm text-zinc-400">{product.Rate} / 5</span>
                      {product.Reviews > 0 && <span className="text-sm text-zinc-500">· {product.Reviews} reviews</span>}
                      {product.Questions > 0 && <span className="text-sm text-zinc-500">· {product.Questions} Q&A</span>}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs text-zinc-600">
                    {product.Views > 0 && <span>{product.Views.toLocaleString()} views</span>}
                    {product.PublishDate && <span>Listed {new Date(product.PublishDate).toLocaleDateString()}</span>}
                    {product.ModifiedOn  && <span>Updated {new Date(product.ModifiedOn).toLocaleDateString()}</span>}
                  </div>
                  {product.Url && (
                    <button onClick={() => window.open(`https://www.tvcmall.com${product.Url}`, "_blank")}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white text-sm font-medium transition-colors">
                      <ExternalIcon />View on TVCMALL
                    </button>
                  )}
                </div>
              </div>

              {/* BULK PRICING */}
              {priceList.length > 0 && (
                <Section title="Bulk Pricing" badge={`${priceList.length} tiers`}>
                  <div className="overflow-hidden rounded-xl border border-zinc-800">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-zinc-800 bg-zinc-800/60">
                          <th className="px-4 py-2.5 text-left text-zinc-400 font-medium">Min. Qty</th>
                          <th className="px-4 py-2.5 text-left text-zinc-400 font-medium">Unit Price</th>
                          <th className="px-4 py-2.5 text-left text-zinc-400 font-medium">Saving</th>
                          <th className="px-4 py-2.5 text-left text-zinc-400 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {priceList.map((tier, i) => {
                          const base = priceList[0]?.UnitPrice;
                          const pct  = base && tier.UnitPrice < base ? Math.round((1 - tier.UnitPrice / base) * 100) : null;
                          const qty  = tier.MinimumQuantity ?? tier.MinimumOrderQuantity;
                          return (
                            <tr key={i} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors">
                              <td className="px-4 py-3 text-zinc-300 font-medium">{qty}+</td>
                              <td className="px-4 py-3 text-emerald-400 font-bold">${Number(tier.UnitPrice).toFixed(2)}</td>
                              <td className="px-4 py-3">{pct ? <span className="text-emerald-500 font-medium">{pct}% off</span> : <span className="text-zinc-600">—</span>}</td>
                              <td className="px-4 py-3">
                                {tier.Invalid
                                  ? <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">Unavailable</span>
                                  : tier.CurrentInterval
                                  ? <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Current tier</span>
                                  : <span className="text-xs text-zinc-600">—</span>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Section>
              )}

              {/* VARIANTS */}
              {product.Spu?.Items && product.Spu.Items.length > 0 && (
                <Section title="Variants" badge={`${product.Spu.Items.length} options`}>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {product.Spu.Items.map(v => {
                      const active = selectedVariant?.SKU === v.SKU;
                      const stockLabel = {
                        1: "In Stock",
                        2: "In Stock",
                        3: "Low Stock",
                        4: "Out of Stock",
                        5: "Pre-order",
                        6: "Available",
                      };
                      return (
                        <button key={v.SKU} onClick={() => setSelectedVariant(active ? null : v)}
                          className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${active ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-700 bg-zinc-800/60 hover:border-zinc-500"}`}>
                          {v.Image && (
                            <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 bg-zinc-700 border border-zinc-700/50">
                              <img src={imgUrl(v.Image)} alt={v.Attributes?.Color} className="w-full h-full object-cover" onError={e => { e.currentTarget.style.display = "none"; }} />
                            </div>
                          )}
                          {v.Attributes && Object.entries(v.Attributes).map(([k, val]) => <div key={k} className="text-xs font-semibold text-white leading-tight">{val}</div>)}
                          <div className="text-xs text-zinc-500 font-mono mt-0.5">{v.SKU}</div>
                          {v.StockStatus && (
                            <div className={`text-xs mt-1 font-medium ${v.StockStatus === 4 ? "text-red-400" : "text-emerald-400"}`}>
                              {stockLabel[v.StockStatus] ?? `Status ${v.StockStatus}`}
                            </div>
                          )}
                          {v.IsDefault && <div className="text-xs text-zinc-600 mt-0.5">Default</div>}
                        </button>
                      );
                    })}
                  </div>
                  {selectedVariant && (
                    <div className="mt-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-400">
                      ✓ Will import variant: <span className="font-mono font-semibold">{selectedVariant.SKU}</span>
                      {selectedVariant.Attributes && ` — ${Object.values(selectedVariant.Attributes).join(", ")}`}
                    </div>
                  )}
                </Section>
              )}

              {/* SPECIFICATIONS */}
              {product.Properties && Object.keys(product.Properties).length > 0 && (
                <Section title="Specifications" badge={`${Object.keys(product.Properties).length} fields`}>
                  <div className="overflow-hidden rounded-xl border border-zinc-800">
                    <table className="w-full">
                      <tbody>
                        {Object.entries(product.Properties).map(([k, v]) => (
                          <tr key={k} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/20 transition-colors">
                            <td className="px-4 py-2.5 text-sm text-zinc-400 font-medium w-2/5">{k}</td>
                            <td className="px-4 py-2.5 text-sm text-zinc-200">{v || "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Section>
              )}

              {/* DESCRIPTION */}
              {product.Description && (
                <Section title="Product Description" defaultOpen={false}>
                  <div className="text-sm text-zinc-300 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_li]:text-zinc-300 [&_p]:text-zinc-300 [&_p]:mb-2 [&_strong]:text-white [&_h5]:hidden"
                    dangerouslySetInnerHTML={{ __html: product.Description }} />
                </Section>
              )}

              {/* PACKAGE INCLUDES */}
              {product.PackageList?.length > 0 && (
                <Section title="Package Includes" badge={`${product.PackageList.length} items`}>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.PackageList.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-zinc-300 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {/* COMPATIBLE DEVICES */}
              {product.Applicables?.length > 0 && (
                <Section title="Compatible Devices" badge={`${product.Applicables.length}`}>
                  <div className="flex flex-wrap gap-2">
                    {product.Applicables.map((d, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-xs text-zinc-300">{d.DisplayName}</span>
                    ))}
                  </div>
                </Section>
              )}

              {/* SHIPPING & LOGISTICS */}
              <Section title="Shipping & Logistics">
                <div>
                  <InfoRow label="Gross Weight"    value={product.Properties?.["Gross Weight"]} />
                  <InfoRow label="Volume Weight"   value={product.Properties?.["Volume Weight"]} />
                  <InfoRow label="Length"          value={product.Properties?.Length} />
                  <InfoRow label="Width"           value={product.Properties?.Width} />
                  <InfoRow label="Height"          value={product.Properties?.Height} />
                  <InfoRow label="Package Length"  value={product.Properties?.PackageLength} />
                  <InfoRow label="Package Width"   value={product.Properties?.PackageWidth} />
                  <InfoRow label="Package Height"  value={product.Properties?.PackageHeight} />
                  <InfoRow label="Qty per Carton"  value={product.Properties?.PackageQuantity} />
                  <InfoRow label="Customs HS Code" value={product.CustomsCode} mono />
                  <InfoRow label="Logistics Tags"  value={product.LogisticsTags} />
                  <InfoRow label="Warehouse"       value={product.Warehouse?.join(", ")} />
                  <InfoRow label="Allowed Markets" value={product.AllowSaleCountrys?.join(", ")} />
                </div>
              </Section>

              {/* CATEGORY PATH */}
              {product.HierarchyInfo && (
                <Section title="Category Path" defaultOpen={false}>
                  <div className="flex flex-wrap items-center gap-1.5 text-sm mb-2">
                    {product.HierarchyInfo.Ancestors?.map((a, i) => (
                      <React.Fragment key={i}>
                        <span className="text-zinc-400">{a.Name}</span>
                        <span className="text-zinc-600">›</span>
                      </React.Fragment>
                    ))}
                    <span className="text-emerald-400 font-medium">{product.CatalogName}</span>
                  </div>
                  <div className="text-xs text-zinc-600 font-mono">Code: {product.CatalogCode}</div>
                </Section>
              )}

              {/* PROMOTIONS */}
              {(product.Promotion || product.GroupBuy || product.PreSales || product.Coupons?.length > 0) && (
                <Section title="Promotions">
                  {product.Promotion  && <div className="p-3 mb-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-300">🏷️ {JSON.stringify(product.Promotion)}</div>}
                  {product.GroupBuy   && <div className="p-3 mb-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm text-purple-300">👥 {JSON.stringify(product.GroupBuy)}</div>}
                  {product.PreSales   && <div className="p-3 mb-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300">🔔 {JSON.stringify(product.PreSales)}</div>}
                  {product.Coupons?.length > 0 && <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-sm text-pink-300">🎫 {product.Coupons.length} coupon(s) available</div>}
                </Section>
              )}

              {/* SUPPLIER CONTACT */}
              {product.Contactor && (
                <Section title="Supplier Contact">
                  <div className="flex items-start gap-4">
                    {product.Contactor.Photo && (
                      <img src={product.Contactor.Photo} alt={product.Contactor.Name}
                        className="w-12 h-12 rounded-full object-cover border border-zinc-700 shrink-0 mt-1"
                        onError={e => { e.currentTarget.style.display = "none"; }} />
                    )}
                    <div className="flex-1 min-w-0">
                      <InfoRow label="Name"     value={product.Contactor.Name} />
                      <InfoRow label="Email"    value={product.Contactor.Email} />
                      <InfoRow label="Tel"      value={product.Contactor.Tel} />
                      <InfoRow label="Skype"    value={product.Contactor.Skype} />
                      <InfoRow label="WeChat"   value={product.Contactor.WeChat} />
                      <InfoRow label="WhatsApp" value={product.Contactor.WhatsApp} />
                    </div>
                    {product.Contactor.WhatsApp && (
                      <a href={`https://wa.me/${product.Contactor.WhatsApp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer"
                        className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-medium transition-colors mt-1">
                        <WhatsAppIcon />Chat
                      </a>
                    )}
                  </div>
                </Section>
              )}

              {/* SEO INFO */}
              {product.ProductSEO && (
                <Section title="SEO Information" defaultOpen={false}>
                  <div>
                    <InfoRow label="SEO Title"       value={product.ProductSEO.SeoTitle} />
                    <InfoRow label="SEO Description" value={product.ProductSEO.SeoDescription} />
                    <InfoRow label="Language"        value={product.ProductSEO.LanguageCode} />
                    <InfoRow label="Last Updated"    value={product.ProductSEO.updateddate ? new Date(product.ProductSEO.updateddate).toLocaleString() : null} />
                  </div>
                </Section>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════
              EDIT MODE
          ══════════════════════════════════════════════════════ */}
          {mode === "edit" && (
            <div className="p-7 space-y-6">

              {/* ── IMAGES EDITOR ── */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">Product Images</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Reorder, delete, set main image, or upload your own</p>
                  </div>
                  <button onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors">
                    <PlusIcon />Add Images
                  </button>
                  <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleAddImages} />
                </div>

                {editImages.length === 0 ? (
                  <button onClick={() => fileInputRef.current?.click()}
                    className="w-full h-36 rounded-2xl border-2 border-dashed border-zinc-700 hover:border-emerald-500/50 flex flex-col items-center justify-center gap-2 text-zinc-500 hover:text-zinc-300 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors"><PlusIcon /></div>
                    <span className="text-sm">Click to upload images</span>
                    <span className="text-xs text-zinc-600">JPG, PNG, WEBP supported</span>
                  </button>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {editImages.map((img, idx) => {
                      const src = img.preview ?? img.url;
                      return (
                        <div key={img.id} className={`relative group rounded-xl overflow-hidden aspect-square border-2 transition-all ${img.isMain ? "border-emerald-500 ring-2 ring-emerald-500/30" : "border-zinc-700"}`}>
                          {src ? (
                            <img src={src} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-zinc-800 flex items-center justify-center"><ImgPlaceholder /></div>
                          )}

                          {/* Main badge */}
                          {img.isMain && (
                            <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-emerald-500 text-white text-xs font-bold">Main</div>
                          )}

                          {/* Local upload badge */}
                          {img.file && (
                            <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-zinc-900/80 text-zinc-300 text-xs">Custom</div>
                          )}

                          {/* Hover controls */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5">
                            {!img.isMain && (
                              <button onClick={() => setMainImage(img.id)}
                                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors">
                                <StarOutlineIcon />Set Main
                              </button>
                            )}
                            <div className="flex gap-1">
                              {idx > 0 && (
                                <button onClick={() => moveImage(img.id, -1)}
                                  className="w-7 h-7 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-white text-xs flex items-center justify-center transition-colors">←</button>
                              )}
                              {idx < editImages.length - 1 && (
                                <button onClick={() => moveImage(img.id, 1)}
                                  className="w-7 h-7 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-white text-xs flex items-center justify-center transition-colors">→</button>
                              )}
                              <button onClick={() => removeImage(img.id)}
                                className="w-7 h-7 rounded-lg bg-red-600 hover:bg-red-500 text-white flex items-center justify-center transition-colors">
                                <TrashIcon />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* Add more slot */}
                    <button onClick={() => fileInputRef.current?.click()}
                      className="aspect-square rounded-xl border-2 border-dashed border-zinc-700 hover:border-emerald-500/50 flex flex-col items-center justify-center gap-1 text-zinc-600 hover:text-zinc-400 transition-all">
                      <PlusIcon />
                      <span className="text-xs">Add</span>
                    </button>
                  </div>
                )}
              </div>

              {/* ── CORE FIELDS ── */}
              <div className="grid grid-cols-1 gap-5">

                {/* Title */}
                <div>
                  <FieldLabel hint="The name shown to customers in your store">Product Title</FieldLabel>
                  <input value={editTitle} onChange={e => setEditTitle(e.target.value)} className={inputCls} placeholder="Product title" />
                </div>

                {/* SKU + Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <FieldLabel hint="Your internal SKU / item code">SKU</FieldLabel>
                    <input value={editSku} onChange={e => setEditSku(e.target.value)} className={inputCls} placeholder="SKU" />
                  </div>
                  <div>
                    <FieldLabel>Category</FieldLabel>
                    <input value={editCategory} onChange={e => setEditCategory(e.target.value)} className={inputCls} placeholder="e.g. Smart Glasses" />
                  </div>
                </div>

                {/* Price + Compare Price + Stock */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <FieldLabel hint="Selling price in your store">Price ($)</FieldLabel>
                    <input value={editPrice} onChange={e => setEditPrice(e.target.value)} className={inputCls} placeholder="0.00" type="number" min="0" step="0.01" />
                  </div>
                  <div>
                    <FieldLabel hint="Original / compare-at price (shows as strikethrough)">Compare Price ($)</FieldLabel>
                    <input value={editComparePrice} onChange={e => setEditComparePrice(e.target.value)} className={inputCls} placeholder="0.00" type="number" min="0" step="0.01" />
                  </div>
                  <div>
                    <FieldLabel hint="Initial stock quantity in your store">Stock Qty</FieldLabel>
                    <input value={editStock} onChange={e => setEditStock(e.target.value)} className={inputCls} placeholder="0" type="number" min="0" />
                  </div>
                </div>

                {/* Status + Weight */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <FieldLabel>Product Status</FieldLabel>
                    <select value={editStatus} onChange={e => setEditStatus(e.target.value)}
                      className={`${inputCls} cursor-pointer`}>
                      <option value="active">Active — visible in store</option>
                      <option value="draft">Draft — hidden from store</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <div>
                    <FieldLabel hint="Used for shipping calculations">Weight</FieldLabel>
                    <input value={editWeight} onChange={e => setEditWeight(e.target.value)} className={inputCls} placeholder="e.g. 0.134kg" />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <FieldLabel hint="Comma-separated tags for filtering and search">Tags</FieldLabel>
                  <input value={editTags} onChange={e => setEditTags(e.target.value)} className={inputCls} placeholder="e.g. smart glasses, ai, wearable, photography" />
                </div>

                {/* Description */}
                <div>
                  <FieldLabel hint="Full product description — supports HTML">Description</FieldLabel>
                  <textarea value={editDescription} onChange={e => setEditDescription(e.target.value)}
                    className={`${textareaCls} min-h-48`} placeholder="Product description..." />
                  <p className="text-xs text-zinc-600 mt-1">HTML is supported. The TVCMALL description has been pre-filled above — edit as needed.</p>
                </div>

              </div>

              {/* ── IMPORT SUMMARY ── */}
              <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-700/50">
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Import Summary</div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                  {[
                    { label: "Title",         value: editTitle || "—" },
                    { label: "SKU",           value: editSku || "—" },
                    { label: "Price",         value: editPrice ? `$${editPrice}` : "—" },
                    { label: "Compare Price", value: editComparePrice ? `$${editComparePrice}` : "—" },
                    { label: "Stock",         value: editStock !== "" ? `${editStock} units` : "—" },
                    { label: "Status",        value: editStatus },
                    { label: "Category",      value: editCategory || "—" },
                    { label: "Images",        value: `${editImages.length} image${editImages.length !== 1 ? "s" : ""}` },
                    { label: "Source Item",   value: product.SKU },
                  ].map(r => (
                    <div key={r.label} className="flex items-center justify-between py-1.5 border-b border-zinc-700/30 last:border-0">
                      <span className="text-zinc-500">{r.label}</span>
                      <span className="text-zinc-200 font-medium truncate max-w-48 text-right">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* ── FOOTER ── */}
        {product && !loading && (
          <div className="px-7 py-4 border-t border-zinc-800 bg-zinc-950/90 shrink-0">
            {mode === "preview" ? (
              <div className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  {selectedVariant && (
                    <div className="text-xs text-emerald-400 mb-0.5">
                      Variant: {selectedVariant.SKU}{selectedVariant.Attributes && ` — ${Object.values(selectedVariant.Attributes).join(", ")}`}
                    </div>
                  )}
                  <div className="text-xs text-zinc-500 truncate">{product.Title}</div>
                  <div className="text-sm font-bold text-white">{displayPrice}</div>
                </div>
                <button onClick={enterEditMode}
                  className="h-11 px-6 rounded-xl bg-zinc-700 hover:bg-zinc-600 border border-zinc-600 text-white text-sm font-semibold flex items-center gap-2 transition-colors shrink-0">
                  <EditIcon />
                  Edit & Customize
                </button>
                <button onClick={() => { enterEditMode(); setTimeout(() => setMode("edit"), 0); }}
                  className="h-11 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/30 shrink-0">
                  <UploadIcon />
                  Quick Import
                </button>
              </div>
            ) : (
              <>
                {/* Import Status Message */}
                {importStatus && (
                  <div className={`mb-4 p-4 rounded-xl border ${
                    importStatus.type === 'success' 
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                      : 'bg-red-500/10 border-red-500/20 text-red-400'
                  }`}>
                    <div className="text-sm whitespace-pre-line">{importStatus.message}</div>
                  </div>
                )}

                <div className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-zinc-500">Ready to import with your customizations</div>
                  <div className="text-sm font-bold text-white">{editTitle || product.Title}</div>
                </div>
                <button onClick={() => setMode("preview")}
                  className="h-11 px-5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white text-sm font-medium flex items-center gap-2 transition-colors shrink-0">
                  <ArrowLeftIcon />Back
                </button>
                <button onClick={handleImport} disabled={importing}
                  className="h-11 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/30 shrink-0">
                  {importing
                    ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Importing…</span></>
                    : <><UploadIcon /><span>Import to Store</span></>}
                </button>
              </div>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
