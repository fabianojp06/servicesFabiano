import type { NextConfig } from "next";

//const nextConfig: NextConfig = {
  /* config options here */
//  reactCompiler: true,
//};


// next.config.ts — jeito correto para Next.js
const nextConfig = {
  async rewrites() {
    return [
      { source: '/app/:path*', destination: 'https://fabianojp06.github.io/:path*' }
    ]
  }
}

export default nextConfig;


