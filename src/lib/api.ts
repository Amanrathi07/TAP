export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
  }
}

let authToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

export function setUnauthorizedHandler(fn: (() => void) | null) {
  onUnauthorized = fn;
}

type Query = Record<string, string | number | boolean | undefined | null>;

type Options = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  form?: FormData;
  query?: Query;
};

function toQueryString(query?: Query) {
  if (!query) return "";
  const parts = Object.entries(query)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
  return parts.length ? `?${parts.join("&")}` : "";
}

export async function api<T>(path: string, { method = "GET", body, form, query }: Options = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}${toQueryString(query)}`, {
      method,
      headers,
      body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new ApiError("Can't reach the TAP server. Check your connection and try again.", 0);
  }

  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && authToken) onUnauthorized?.();
    const message = data?.error?.message ?? `Request failed (${res.status})`;
    throw new ApiError(message, res.status, data?.error?.details);
  }
  return data as T;
}

/** Uploads a local image (file:// or blob: URI) and returns the hosted URL. */
export async function uploadImage(uri: string, mimeType = "image/jpeg"): Promise<string> {
  const form = new FormData();
  const name = `upload.${mimeType.split("/")[1] ?? "jpg"}`;
  if (uri.startsWith("blob:") || uri.startsWith("data:")) {
    const blob = await (await fetch(uri)).blob();
    form.append("file", blob, name);
  } else {
    // React Native's FormData accepts { uri, name, type } objects.
    form.append("file", { uri, name, type: mimeType } as unknown as Blob);
  }
  const { url } = await api<{ url: string }>("/uploads", { method: "POST", form });
  return url;
}
