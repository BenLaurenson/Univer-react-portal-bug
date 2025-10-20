import { UniverPlugin } from '@univerjs/webpack-plugin'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Required: Univer incompatible with Strict Mode

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(new UniverPlugin())
    }
    return config
  },
}

export default nextConfig
