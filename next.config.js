/** @type {import('next').NextConfig} */
const nextConfig = {
  // Expose the APIs at the short paths from the spec (/feed, /swipe, /matches)
  async rewrites() {
    return [
      { source: "/feed", destination: "/api/feed" },
      { source: "/swipe", destination: "/api/swipe" },
      { source: "/matches", destination: "/api/matches" },
    ];
  },
};

module.exports = nextConfig;
