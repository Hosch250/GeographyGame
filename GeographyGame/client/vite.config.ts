import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // VITE_API_PROXY (in .env.development.local): the API the dev server passes /api and /gameHub on to. The page then
  // calls its own origin, as it does in production, so the API's session cookie (HttpOnly, SameSite=Strict) goes along.
  const api = loadEnv(mode, process.cwd(), 'VITE_').VITE_API_PROXY
  return {
    plugins: [react()],
    server: api
      ? {
          proxy: {
            '/api': { target: api, changeOrigin: true, secure: false },
            '/gameHub': { target: api, changeOrigin: true, secure: false, ws: true },
          },
        }
      : undefined,
  }
})
