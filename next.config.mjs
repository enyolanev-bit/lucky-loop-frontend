/** @type {import('next').NextConfig} */
// Static-export mode (GitHub Pages) is opt-in via env so dev/Vercel are unaffected.
// PAGES_BASE_PATH is the repo sub-path, e.g. "/lucky-loop-frontend" (set by CI).
const basePath = process.env.PAGES_BASE_PATH || ''
const nextConfig = {
  output: process.env.STATIC_EXPORT ? 'export' : undefined,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
}
export default nextConfig
