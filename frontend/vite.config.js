import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// relative paths work on both github.io/repo and a custom domain
export default defineConfig({ plugins: [react()], base: './' })
