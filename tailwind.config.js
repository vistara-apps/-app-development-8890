/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 83% 37%)',
        accent: 'hsl(19 91% 57%)',
        success: 'hsl(122 39% 39%)',
        warning: 'hsl(35 95% 47%)',
        destructive: 'hsl(0 69% 33%)',
        info: 'hsl(200 77% 42%)',
        text: 'hsl(220 13% 13%)',
        muted: 'hsl(220 14% 50%)',
        surface: 'hsl(0 0% 100%)',
        background: 'hsl(210 40% 96%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '20px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 1px 2px 0 hsla(0,0%,0%,0.05), 0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)',
        'modal': '0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -2px hsla(0,0%,0%,0.1)',
        'inset': 'inset 0 2px 4px 0 hsla(0,0%,0%,0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}