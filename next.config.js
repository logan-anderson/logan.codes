require("dotenv").config();

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  redirects: async () => [
    {
      source: "/blog/[slug]",
      destination: "/blog",
      permanent: true,
    },
  ],
};
module.exports = nextConfig;
