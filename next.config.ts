import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for AWS Amplify (S3 + CloudFront)
  output: "export",
  // Trailing slash → generates /cs/index.html instead of /cs.html
  trailingSlash: true,
};

export default nextConfig;
