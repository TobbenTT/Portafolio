import type { NextConfig } from "next";

// Dirección pública: tobben.site/portafolio/tobben (la portada de tobben.site es TobbenCorp).
const config: NextConfig = {
  basePath: "/portafolio/tobben",
  // Un solo servidor Node autocontenido: es lo que corre dentro del contenedor.
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/shots/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default config;
