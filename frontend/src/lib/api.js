/**
 * Backend base URL without trailing slash (includes /shopix prefix).
 */
export function getApiBase() {
  return (
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) ||
    "http://localhost:4000/shopix"
  ).replace(/\/$/, "");
}

export function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
