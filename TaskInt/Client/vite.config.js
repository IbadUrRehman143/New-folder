import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // Ye line lazmi honi chahiye
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(), // React support ke liye
    tailwindcss(), // Tailwind v4 support ke liye
  ],
})