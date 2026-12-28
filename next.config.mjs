/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Dominio canónico: www. El apex redirige conservando ruta y query.
    // /api queda fuera para no romper webhooks (Stripe no sigue redirecciones).
    return [
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "awgenesis.com" }],
        destination: "https://www.awgenesis.com/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
