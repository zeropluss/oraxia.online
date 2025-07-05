/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
    "./src/**/*.{vue,svelte}"
  ],
  theme: {
    extend: {
      colors: {
        // Oraxia Spider Queen Theme
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
          dark: '#1a0d1a',
          purple: '#4a1a4a',
          violet: '#6b2c6b'
        },
        accent: {
          green: '#00ff88',
          toxic: '#88ff00',
          glow: '#00ffaa'
        },
        warframe: {
          blue: '#00d4ff',
          gold: '#ffd700',
          red: '#ff6b6b',
          energy: '#4ecdc4'
        },
        gray: {
          50: '#fafafa',
          100: '#dadada',
          200: '#bababa',
          300: '#9a9a9a',
          400: '#7a7a7a',
          500: '#5a5a5a',
          600: '#3a3a3a',
          700: '#2a2a2a',
          800: '#1a1a1a',
          900: '#0f0f0f'
        }
      },
      fontFamily: {
        'primary': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'heading': ['Orbitron', 'Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem',
        '7xl': '4.5rem'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spider-crawl': 'spiderCrawl 3s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 255, 136, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 255, 136, 0.8)' }
        },
        spiderCrawl: {
          '0%': { transform: 'translateX(-10px) rotate(-5deg)' },
          '50%': { transform: 'translateX(10px) rotate(5deg)' },
          '100%': { transform: 'translateX(-10px) rotate(-5deg)' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'spider-web': 'url("/images/spider-web-pattern.svg")',
        'oraxia-hero': 'linear-gradient(135deg, #1a0d1a 0%, #4a1a4a 50%, #6b2c6b 100%)'
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 255, 136, 0.3)',
        'glow-lg': '0 0 40px rgba(0, 255, 136, 0.4)',
        'toxic': '0 0 20px rgba(136, 255, 0, 0.3)',
        'spider': '0 4px 20px rgba(74, 26, 74, 0.3)'
      },
      backdropBlur: {
        'xs': '2px'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    function({ addUtilities }) {
      addUtilities({
        '.text-shadow': {
          'text-shadow': '2px 2px 4px rgba(0, 0, 0, 0.5)'
        },
        '.text-shadow-glow': {
          'text-shadow': '0 0 10px rgba(0, 255, 136, 0.5)'
        },
        '.bg-spider-pattern': {
          'background-image': 'radial-gradient(circle at 2px 2px, rgba(74, 26, 74, 0.15) 1px, transparent 0)',
          'background-size': '20px 20px'
        }
      })
    }
  ]
} 