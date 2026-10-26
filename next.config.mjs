/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Remote placeholder hosts used by the demo gallery/portraits.
    // Replace the URLs in `src/lib/config.ts` with your own photos and
    // remove these entries once you serve images from /public.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
