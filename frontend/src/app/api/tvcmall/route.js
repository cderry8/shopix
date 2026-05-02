const BASE = "https://openapi.tvc-mall.com";

const EMAIL = process.env.TVCMALL_EMAIL || "cyubahiroderrickk@gmail.com";
const PASSWORD = process.env.TVCMALL_PASSWORD || "Cyubahiroderrick1?";

// 🧠 token cache (server memory)
let cachedToken = null;
let tokenExpiry = 0;


async function getToken() {
  const now = Date.now();

  if (cachedToken && now < tokenExpiry) {
    return cachedToken;
  }

  console.log("🔄 Token expired or missing. Fetching new token...");

  try {
    if (!EMAIL || !PASSWORD) {
      throw new Error("TVCMALL_EMAIL and TVCMALL_PASSWORD must be set in environment");
    }

    const url = `${BASE}/Authorization/GetAuthorization?email=${encodeURIComponent(
      EMAIL,
    )}&password=${encodeURIComponent(PASSWORD)}`;

    const res = await fetch(url);
    const data = await res.json();

    console.log("🔐 Token API response:", data);

    if (!data?.Success || !data?.AuthorizationToken) {
      console.error("❌ Token fetch failed:", data);
      throw new Error("Token fetch failed");
    }

    cachedToken = data.AuthorizationToken;

    // ⏳ No official expiry → assume 2 hours
    tokenExpiry = now + 1000 * 60 * 60 * 2;

    console.log("✅ New token acquired");

    return cachedToken;
  } catch (err) {
    console.error("🔥 Token fetch error:", err.message);
    throw err;
  }
}

// 🔁 FETCH WITH AUTO TOKEN + RETRY
async function tvcFetch(url) {
  let token = await getToken();

  let res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `TVC ${token}`,
    }
  });

  let data = await res.json();

  // 🚨 Handle unauthorized (token OR bad params)
  if (data?.Message === "unauthorized") {
    console.warn("⚠️ Unauthorized response detected");

    // retry ONLY ONCE with fresh token
    console.warn("🔄 Forcing token refresh and retrying...");

    cachedToken = null;
    tokenExpiry = 0;

    token = await getToken();

    res = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `TVC ${token}`,
      },
    });

    data = await res.json();

    console.warn("📦 Retry response:", data);
  }

  return data;
}

// 🚀 API ROUTE
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  try {
    // =========================
    // 🔍 SEARCH PRODUCTS
    // =========================
    if (action === "search") {
      const q = searchParams.get("q")?.trim() || "";
      const pageSize = parseInt(searchParams.get("pageSize") || "40");
      const lastProductId = searchParams.get("lastProductId");

      const params = new URLSearchParams({
        Status: "1",
        PageSize: "500",
      });

      if (lastProductId && !isNaN(lastProductId)) {
        params.set("lastProductId", lastProductId);
      }

      const url = `${BASE}/OpenApi/Product/Search?${params}`;
      const data = await tvcFetch(url);
      let products = data?.ProductItemNoList || [];

      // Filter by product name
      if (q) {
        const lower = q.toLowerCase();
        products = products.filter(p =>
          p.ProductName?.toLowerCase().includes(lower)
        );
      }

      return Response.json({
        success: true,
        products: products.slice(0, pageSize),
        total: products.length,
        lastProductId: data?.lastProductId || null,
      });
    }

    // =========================
    // 📄 PRODUCT DETAIL
    // =========================
    if (action === "detail") {
      const itemNo = searchParams.get("itemNo");

      if (!itemNo) {
        return Response.json(
          { success: false, message: "itemNo is required" },
          { status: 400 }
        );
      }

      try {
        // Make parallel API calls
        // Make parallel API calls using tvcFetch (handles token automatically)
        const [newDetailData, oldDetailData] = await Promise.all([
          tvcFetch(`${BASE}/OpenApi/Product/Detail_NewVersion?ItemNo=${encodeURIComponent(itemNo)}`),
          tvcFetch(`${BASE}/OpenApi/Product/Detail?ItemNo=${encodeURIComponent(itemNo)}`),
        ]);
        console.log("📄 TVCMALL New Detail Response:", newDetailData);
        console.log("📄 TVCMALL Old Detail Response:", oldDetailData);

        return Response.json({
          success: true,
          detail: newDetailData || null,          // Detail_NewVersion returns root object
          priceList: oldDetailData?.Detail?.PriceList || [],
        });
      } catch (error) {
        console.error("🔥 Detail API Error:", error);
        return Response.json(
          { success: false, message: "Failed to fetch product details" },
          { status: 500 }
        );
      }
    }

    // =========================
    // ❌ INVALID ACTION
    // =========================
    return Response.json(
      { success: false, message: "Invalid action" },
      { status: 400 }
    );
  } catch (err) {
    console.error("🔥 API Error:", err.message);

    return Response.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}