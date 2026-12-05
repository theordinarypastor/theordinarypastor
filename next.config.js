/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/vbc', destination: '/give', permanent: false }]
  },
}

module.exports = nextConfig
