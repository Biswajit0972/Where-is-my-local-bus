import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Expose on your LAN so you can open the dev server on an Android phone.
    // Note: browsers only allow GPS on HTTPS or localhost — see README.
    host: true,
    port: 5173,
  },
})
