import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  // Generates static files in the ./out folder
  output: "export",

  // Required if deploying to https://<username>.github.io/<repo-name>/
  // Omit this if using a custom domain or <username>.github.io repo
  basePath: isProd ? "/my-app" : "",

  // Disables the Image Optimization API, which requires a server
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
