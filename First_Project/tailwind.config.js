/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        'olive':'rgb(124,124,0)',
        'lavendar':'rgb(175,122,213)'
      },
    },
  },
  plugins: [],
}

