import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 8000,
        proxy: {
            '/products': {
                target: 'http://172.31.26.188:8000',
                changeOrigin: true,
                secure: false,
            },
            '/inventory': {
                target: 'http://172.31.26.188:8000',
                changeOrigin: true,
                secure: false,
            },
            '/orders': {
                target: 'http://172.31.26.188:8000',
                changeOrigin: true,
                secure: false,
            }
        }
    }
})
