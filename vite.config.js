import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

() => {
  console.log(5 * 2)
  console.log(1)
}


// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
})
