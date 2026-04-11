import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const devHost = env.VITE_DEV_HOST || env.FRONT_HOST || '0.0.0.0'
  const devPort = Number(env.VITE_DEV_PORT || env.FRONT_PORT || 5174)
  const backendHost = env.VITE_BACKEND_HOST || env.BACKEND_HOST || 'localhost'
  const backendPort = env.VITE_BACKEND_PORT || env.BACKEND_PORT || '8000'

  return {
    plugins: [react()],
    server: {
      host: devHost,
      port: devPort,
      strictPort: true,
      proxy: {
        '/api': {
          target: `http://${backendHost}:${backendPort}`,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})
