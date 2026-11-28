import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 静的な HTML として書き出し、Cloudflare Workers の Static Assets で配信する
  output: 'export',
  images: {
    // 静的エクスポートでは Next.js の画像最適化サーバーが使えないため
    unoptimized: true,
  },
};

export default nextConfig;
