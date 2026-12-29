/** @type {import('next').NextConfig} */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '')
const isXamppExport = process.env.XAMPP_EXPORT === '1'

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  ...(isXamppExport ? { output: 'export', distDir: '.next-xampp' } : {}),
  ...(basePath ? { basePath } : {}),
  outputFileTracingIncludes: {
    '/**': ['./.v0-cms/**/*.md'],
  },
}

export default nextConfig
