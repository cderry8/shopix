const BASE = process.env.TVCMALL_OPENAPI_BASE || "https://openapi.tvc-mall.com";

let cachedToken = null;
let tokenExpiry = 0;

async function getToken() {
  const email = process.env.TVCMALL_EMAIL;
  const password = process.env.TVCMALL_PASSWORD;
  if (!email || !password) {
    throw new Error("TVCMALL_EMAIL and TVCMALL_PASSWORD are not configured");
  }

  const now = Date.now();
  if (cachedToken && now < tokenExpiry) {
    return cachedToken;
  }

  const url = `${BASE}/Authorization/GetAuthorization?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data?.Success || !data?.AuthorizationToken) {
    throw new Error(data?.Message || "TVCMall token fetch failed");
  }

  cachedToken = data.AuthorizationToken;
  tokenExpiry = now + 1000 * 60 * 60 * 2;
  return cachedToken;
}

async function tvcFetchJson(path, options = {}) {
  const token = await getToken();
  const url = path.startsWith("http") ? path : `${BASE}${path}`;
  const headers = {
    Authorization: `TVC ${token}`,
    "Content-Type": "application/json",
    ...options.headers,
  };

  let res = await fetch(url, { ...options, headers });
  let data = await res.json();

  if (data?.Message === "unauthorized") {
    cachedToken = null;
    tokenExpiry = 0;
    const token2 = await getToken();
    res = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `TVC ${token2}`,
        "Content-Type": "application/json",
      },
    });
    data = await res.json();
  }

  return data;
}

/**
 * Push one dropship order to TVCMall (bulkadd accepts an array).
 * @see https://tvcmall.apifox.cn/api-408489819
 */
async function createDropshipOrders(payloadArray) {
  return tvcFetchJson("/order/bulkadd", {
    method: "POST",
    body: JSON.stringify(payloadArray),
  });
}

/**
 * @see https://tvcmall.apifox.cn/api-162165288
 */
async function getOrderInformation(orderId) {
  const q = new URLSearchParams({ orderid: String(orderId) });
  return tvcFetchJson(`/order/Info?${q}`, { method: "GET" });
}

async function searchProducts({ pageSize = 20, lastProductId, status = 1 } = {}) {
  const q = new URLSearchParams({
    Status: String(status),
    PageSize: String(pageSize),
  });
  if (lastProductId != null && String(lastProductId).trim()) {
    q.set("lastProductId", String(lastProductId));
  }
  return tvcFetchJson(`/OpenApi/Product/Search?${q}`, { method: "GET" });
}

async function getProductDetailNewVersion(itemNo) {
  const q = new URLSearchParams({ ItemNo: String(itemNo) });
  return tvcFetchJson(`/OpenApi/Product/Detail_NewVersion?${q}`, { method: "GET" });
}

async function getProductDetail(itemNo) {
  const q = new URLSearchParams({ ItemNo: String(itemNo) });
  return tvcFetchJson(`/OpenApi/Product/Detail?${q}`, { method: "GET" });
}

function extractTvcmallOrderIdFromBulkResponse(data) {
  const orders = data?.data?.orders ?? data?.orders;
  if (!Array.isArray(orders) || orders.length === 0) return null;
  const row = orders[0];
  return row?.OrderInfo?.OrderID || row?.OrderId || row?.OrderID || null;
}

module.exports = {
  getToken,
  createDropshipOrders,
  getOrderInformation,
  searchProducts,
  getProductDetailNewVersion,
  getProductDetail,
  extractTvcmallOrderIdFromBulkResponse,
  BASE,
};
