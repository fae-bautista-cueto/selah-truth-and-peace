/**
 * HTTP security headers for Selah Guided Way.
 *
 * CSP notes:
 * - Zero external third-party domains are allowlisted by default because fonts
 *   (@fontsource/*), images, map TopoJSON (/world-countries-50m.json), and API
 *   routes (/api/chat, /_serverFn/*) are all served from 'self'. External AI
 *   gateway and database writes happen strictly on the server.
 * - script-src keeps 'unsafe-inline' because TanStack Start injects inline SSR
 *   hydration/streaming <script> blocks and __root.tsx runs a small inline
 *   service-worker cleanup script before hydration. Removing 'unsafe-inline'
 *   requires wiring per-request CSP nonces through TanStack Start's SSR entry.
 * - style-src keeps 'unsafe-inline' for Framer Motion transforms, React inline
 *   style attributes, and the SSR fallback error page.
 * - Clickjacking headers (frame-ancestors 'none' and X-Frame-Options: DENY) are
 *   always enforced in production, and skipped only in local dev / sandboxed
 *   AI Studio preview iframes so the preview pane can render the app.
 */

const PREVIEW_IFRAME_HOST_RE = /^ais-(dev|pre)-[a-z0-9-]+\.[a-z0-9-]+\.run\.app(?::\d+)?$/;

function isPreviewIframeRequest(request?: Request): boolean {
  if (import.meta.env.DEV) return true;
  if (!request) return false;

  const forwardedHost = request.headers.get("x-forwarded-host") ?? "";
  const host = (forwardedHost.split(",")[0] ?? request.headers.get("host") ?? "")
    .trim()
    .toLowerCase();
  if (PREVIEW_IFRAME_HOST_RE.test(host)) return true;

  try {
    const urlHost = new URL(request.url).hostname.toLowerCase();
    return PREVIEW_IFRAME_HOST_RE.test(urlHost);
  } catch {
    return false;
  }
}

function resolveSupabaseOrigin(env: unknown): string | null {
  const envRecord = env && typeof env === "object" ? (env as Record<string, unknown>) : undefined;
  const raw =
    (typeof envRecord?.SUPABASE_URL === "string" ? envRecord.SUPABASE_URL : undefined) ||
    (typeof envRecord?.VITE_SUPABASE_URL === "string" ? envRecord.VITE_SUPABASE_URL : undefined) ||
    (typeof process !== "undefined"
      ? process.env?.SUPABASE_URL || process.env?.VITE_SUPABASE_URL
      : undefined);

  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:") return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

export function buildContentSecurityPolicy(options?: {
  env?: unknown;
  allowPreviewFraming?: boolean;
}): string {
  const supabaseOrigin = resolveSupabaseOrigin(options?.env);
  const connectSources = ["'self'"];
  if (supabaseOrigin) {
    connectSources.push(supabaseOrigin);
  }

  const directives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data: blob:",
    `connect-src ${connectSources.join(" ")}`,
    "frame-src 'none'",
  ];

  if (!options?.allowPreviewFraming) {
    directives.push("frame-ancestors 'none'");
  }

  directives.push("object-src 'none'", "base-uri 'self'", "form-action 'self'", "worker-src 'self'", "manifest-src 'self'");

  return directives.join("; ");
}

export function withSecurityHeaders(
  response: Response,
  options?: { request?: Request; env?: unknown },
): Response {
  const allowPreviewFraming = isPreviewIframeRequest(options?.request);
  const headers = new Headers(response.headers);
  headers.set(
    "Content-Security-Policy",
    buildContentSecurityPolicy({ env: options?.env, allowPreviewFraming }),
  );

  if (!allowPreviewFraming) {
    headers.set("X-Frame-Options", "DENY");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
