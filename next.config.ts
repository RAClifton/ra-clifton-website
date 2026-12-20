import type { NextConfig } from "next";

// The AI automation pitch deck is hosted on Cloudflare Pages (project
// raclifton-ai-automation). These rewrites serve it at
// www.raclifton.com/ai-automation/from-bank-statement-to-business-insight
// without copying its files into this repository.
const DECK_ORIGIN = "https://raclifton-ai-automation.pages.dev";
const DECK_PATH = "/ai-automation/from-bank-statement-to-business-insight";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      // The page itself. Ask Pages for the trailing-slash address directly:
      // Next removes trailing slashes and Pages adds them, so forwarding the
      // bare address would bounce between the two.
      { source: DECK_PATH, destination: `${DECK_ORIGIN}${DECK_PATH}/` },
      // Its images and the PDF download.
      { source: `${DECK_PATH}/:path+`, destination: `${DECK_ORIGIN}${DECK_PATH}/:path+` },
    ];
  },
};

export default nextConfig;
