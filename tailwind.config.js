/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(24, 95%, 53%)',
        border: 'hsl(240, 4%, 16%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 6%, 10%)',
        warning: 'hsl(38, 92%, 50%)',
        'danger-bg': 'hsl(0, 84%, 10%)',
        'text-muted': 'hsl(240, 5%, 64%)',
        'shield-glow': 'hsla(142, 76%, 36%, 0.15)',
        'accent-hover': 'hsl(24, 95%, 46%)',
        'primary-hover': 'hsl(142, 76%, 30%)',
        'surface-hover': 'hsl(240, 6%, 14%)',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(240, 10%, 2%, 0.5)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.3)',
        'danger': '0 0 24px hsla(0, 84%, 60%, 0.2)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shield-pulse': 'shield-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'shield-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}