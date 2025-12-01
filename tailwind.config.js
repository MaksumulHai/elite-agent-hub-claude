/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-navy': '#001F3F',
        'primary-blue': '#2563eb',
        'neon-blue': 'rgba(0, 204, 255, 1)',
        'bg-slate': '#f8fafc',
        'cta-gold': '#facc15',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'glow': '0 0 18px rgba(0, 204, 255, 0.35)',
        'glow-strong': '0 0 45px rgba(0, 204, 255, 0.9)',
      },
    },
  },
  plugins: [],
}
