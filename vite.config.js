import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:'/react-deploy', //base:'/react-deploy/', //for github pages
  plugins: [react()],
})
