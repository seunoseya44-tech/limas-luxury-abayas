/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keeps `next dev` from writing its own CLAUDE.md over the project's agent docs.
  agentRules: false,
  // Self-contained server (.next/standalone) for cPanel "Setup Node.js App".
  output: 'standalone',
  // Images are served unoptimised (below), so the native `sharp` binaries are never
  // loaded. Leaving them out keeps the upload small and platform-independent.
  outputFileTracingExcludes: {
    '*': ['node_modules/sharp/**', 'node_modules/@img/**', 'node_modules/@emnapi/**'],
  },
  poweredByHeader: false,
  compress: true,
  images: {
    // Shared hosting: serve the already-optimised .webp files as they are. This
    // avoids the `sharp` native module and on-the-fly image CPU work on the server.
    unoptimized: true,
  },
}

export default nextConfig
