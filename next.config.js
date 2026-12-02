const basePath = process.env.BASE_PATH?.replace(/\/+$/, '') || ''

module.exports = {
  output: 'export',
  basePath,
  trailingSlash: true,
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}
