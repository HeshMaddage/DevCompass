import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [react(), tailwindcss()],
    server: {
        proxy: {
            '/n8n-proxy': {
                target: 'http://localhost:5680',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/n8n-proxy/, '/webhook/learn-topic'),
            },
            '/api/n8n': {
                target: 'http://localhost:5680',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/n8n/, '/webhook/learn-topic'),
            },
        },
    },
})