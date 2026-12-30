/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/blueprint",
        destination: "/blueprint.html",
      }
    ]
  },
  async redirects() {
    return [{ source: "/prompts", destination: "/", permanent: false }];
  },
  experimental: {
    agentFeedback: true,
    turbopackFileSystemCacheForDev: false,
    turbopackFileSystemCacheForBuild: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
