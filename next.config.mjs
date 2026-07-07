/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow Unsplash + common asset hosts used by dropped-in design files.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
