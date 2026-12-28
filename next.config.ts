import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: false,
  },

  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // AVIF primeiro (menor), webP como fallback
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    // Cache das imagens otimizadas: 30 dias
    minimumCacheTTL: 60 * 60 * 24 * 30,

    // Reduzir as larguras ao que o layout realmente usa
    deviceSizes: [640, 828, 1080, 1920, 2560],
    imageSizes: [64, 128, 256, 384],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/y6rjr1va/**",
      },
    ]
  }
};

export default nextConfig;
