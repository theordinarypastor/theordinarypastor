/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: '/vbc-demo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
  },
  async redirects() {
    return [{ source: '/vbc', destination: '/give', permanent: false }]
  },
}

module.exports = nextConfig
