import type { NextConfig } from 'next'

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    deviceSizes: [360, 420, 540, 640, 720, 900, 1080, 1200, 1440, 1920],
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 224, 256, 320],
  },
}

export default config
