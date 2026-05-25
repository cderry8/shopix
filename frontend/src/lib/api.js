const DEFAULT_API_BASE = "https://shopix-3gvj.onrender.com/shopix";

/**
 * Backend base URL without trailing slash (includes /shopix prefix).
 */
export function getApiBase() {
  return (
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) ||
    DEFAULT_API_BASE
  ).replace(/\/$/, "");
}

export function apiUrl(path = "") {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBase()}${suffix}`;
}

export function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
