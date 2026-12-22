export class ApiError extends Error {
  constructor(message, { status = 500, errors = null, data = null } = {}) {
    super(message || "Something went wrong");
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
    this.data = data;
  }
}

export function buildQueryString(params = {}) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    sp.set(key, String(value));
  });
  const str = sp.toString();
  return str ? `?${str}` : "";
}

const apiBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

/**
 * First-party fetch client talking to /api/* (proxied to BACKEND_URL via Next.js rewrites)
 * or NEXT_PUBLIC_API_URL when explicitly configured.
 * Unwraps the shared contract envelope { success, data, meta }.
 */
export async function apiFetch(path, options = {}) {
  const {
    method = "GET",
    body,
    params,
    headers = {},
    signal,
    raw = false,
  } = options;

  const query = params ? buildQueryString(params) : "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const prefix = apiBase
    ? apiBase.endsWith("/api")
      ? apiBase
      : `${apiBase}/api`
    : "/api";
  const url = `${prefix}${normalizedPath}${query}`;

  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const finalHeaders = { ...headers };
  if (!isFormData && body !== undefined && !finalHeaders["Content-Type"]) {
    finalHeaders["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: finalHeaders,
      body:
        body === undefined
          ? undefined
          : isFormData
            ? body
            : JSON.stringify(body),
      credentials: "include",
      signal,
    });
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw new ApiError(
      "Unable to reach the MeraMart server. Please check your connection and try again.",
      { status: 0 }
    );
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.success === false) {
    const message =
      payload?.message ||
      (response.status === 401
        ? "Please sign in to continue."
        : response.status === 403
          ? "You do not have permission to perform this action."
          : response.status === 429
            ? "Too many requests right now. Please wait a moment and try again."
            : `Request failed (${response.status})`);

    throw new ApiError(message, {
      status: response.status,
      errors: payload?.errors || null,
      data: payload?.data || null,
    });
  }

  if (raw) {
    return payload;
  }

  return {
    data: payload?.data ?? null,
    meta: payload?.meta ?? null,
  };
}
