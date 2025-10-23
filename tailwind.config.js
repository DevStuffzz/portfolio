// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: '#0ff', // cyan neon accent
      },
      boxShadow: {
        neon: '0 0 8px #0ff, 0 0 16px #0ff',
      }
    },
  },
  plugins: [],
}
