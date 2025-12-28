import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  typescript: {
    // ⚠️ Ignora errores de TS durante el build
    ignoreBuildErrors: true,
  },
  async headers() {
    return [
      {
        source: '/api/:path*', // Aplica estas reglas a todas las rutas que comienzan con /api/
        headers: [
          {key: 'Access-Control-Allow-Origin', value: '*'}, // Origen permitido
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          }, // Métodos permitidos
          {
            key: 'Access-Control-Allow-Headers',
            value:
              'X-Requested-With, Content-Type, Authorization , Is-Mobile, x-tenant',
          }, // Cabeceras permitidas
          {key: 'Access-Control-Allow-Credentials', value: 'true'}, // Para permitir cookies o credenciales
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/ch',
        destination: '/ch/conversations',
        permanent: true,
      },
      {
        source: '/re',
        destination: '/re/timeline',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
