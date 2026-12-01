/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aqua: {
          darkest: '#050814',
          navy: '#0b112c',
          card: '#0f1738',
          cardBorder: '#1e295d',
          cyan: '#00e5ff',
          blue: '#2979ff',
          neon: '#00f59b',
          amber: '#ffb703',
          crimson: '#ff2a5f',
          purple: '#9d4edd',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'flow-dash': 'flowDash 1.5s linear infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        flowDash: {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 229, 255, 0.4)',
        'glow-crimson': '0 0 25px -5px rgba(255, 42, 95, 0.5)',
        'glow-neon': '0 0 25px -5px rgba(0, 245, 155, 0.4)',
        'glow-amber': '0 0 25px -5px rgba(255, 183, 3, 0.4)',
      }
    },
  },
  plugins: [],
}
