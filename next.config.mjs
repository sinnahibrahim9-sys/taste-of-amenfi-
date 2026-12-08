
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/taste-of-amenfi-',
  trailingSlash: true,

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },
}

export default nextConfig
