// Resolves a path inside /public against the Vite base URL so the build
// works on both GitHub Pages (relative base) and Vercel (root base).
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = base.endsWith('/') ? base : `${base}/`
  return `${normalized}${String(path).replace(/^\//, '')}`
}
