import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Photos can also come from the ImageKit account in .env, and from nowhere else.
const imagekit = process.env.IMAGEKIT_URL_ENDPOINT ? new URL(process.env.IMAGEKIT_URL_ENDPOINT) : null;

/** `frames`: who may show the page inside another page. `connect`: where scripts may send data, besides this website. */
const csp = (frames: string, connect = "") => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${connect}${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frames}`,
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fewer build workers, so builds do not run out of memory on small machines.
  experimental: { cpus: 2 },
  images: {
    qualities: [75, 90],
    remotePatterns: imagekit ? [{ protocol: "https", hostname: imagekit.hostname, pathname: `${imagekit.pathname.replace(/\/+$/, "")}/**`, search: "" }] : [],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp("'self'") },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // The dashboard shows public pages as a preview, but nothing may show the dashboard. Only the dashboard may send files to ImageKit.
      { source: "/admin/:path*", headers: [{ key: "Content-Security-Policy", value: csp("'none'", " https://upload.imagekit.io") }, { key: "X-Frame-Options", value: "DENY" }] },
    ];
  },
};

export default nextConfig;
