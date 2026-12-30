import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        luma: {
          paper: '#F7F4EE',
          cream: '#EFEAE0',
          white: '#FFFFFF',
          line: '#DDD7C9',
          ink: '#111815',
          pine: '#1F2D27',
          stone: '#5E6660',
          coral: '#E8533F',
          'coral-dark': '#C93E2B',
          solar: '#F4B400',
          sage: '#DCE5DD',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'reveal-up': 'revealUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'reveal-fade': 'revealFade 0.6s ease-out both',
        'marquee': 'marquee 28s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
        'underline-in': 'underlineIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        revealUp: {
          '0%': { transform: 'translateY(32px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        revealFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        underlineIn: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
      },
    },
  },
  plugins: [],
}
export default config