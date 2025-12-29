/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'export',
  assetPrefix: process.env.GITHUB_PAGES === 'true' ? '/kube-fitness/' : '',
  basePath: process.env.GITHUB_PAGES === 'true' ? '/kube-fitness' : '',
}

export default nextConfig
