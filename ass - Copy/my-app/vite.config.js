import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // fix frontend port
    strictPort: true, // fail if 5173 is busy
    // proxy: {
    //   '/api': 'http://localhost:5176', // proxy API requests to backend
    // },
  },
});