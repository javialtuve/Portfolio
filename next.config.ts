import type { NextConfig } from 'next'

const makePublicPreviewURL = (() => {
  const publicURL = process.env.FIGMA_PUBLIC_URL
  if (!publicURL) return undefined

  try {
    return new URL(publicURL)
  } catch {
    return undefined
  }
})()

const nextConfig: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: makePublicPreviewURL ? [makePublicPreviewURL.hostname] : [],
  enablePrerenderSourceMaps: false,
  experimental: { cpus: 2 },
}

export default nextConfig
