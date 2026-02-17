import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gym: {
          black: '#0a0a0a',
          dark: '#141414',
          charcoal: '#1a1a1a',
          gray: '#2a2a2a',
          yellow: '#facc15',
          amber: '#f59e0b',
          gold: '#eab308',
          neon: '#fef08a',
          orange: '#ea580c',
          fire: '#f97316',
          red: '#dc2626',
          'red-dark': '#b91c1c',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fire-glow': 'fire-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(250, 204, 21, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(250, 204, 21, 0.6)' },
        },
        'fire-glow': {
          '0%': { boxShadow: '0 0 15px rgba(249, 115, 22, 0.4), 0 0 30px rgba(220, 38, 38, 0.2)' },
          '100%': { boxShadow: '0 0 25px rgba(249, 115, 22, 0.6), 0 0 50px rgba(220, 38, 38, 0.3)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'thunder': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gym-mesh': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
        'gradient-fire': 'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #dc2626 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
