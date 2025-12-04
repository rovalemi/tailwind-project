import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite con el plugin oficial de Tailwind v4.1 y React
export default defineConfig({
  plugins: [react(), tailwindcss()],
})

