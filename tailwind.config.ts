import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        'accent-custom': 'hsl(var(--accent-custom))',
        'accent-cyan': 'hsl(var(--accent-cyan))',
        'accent-pink': 'hsl(var(--accent-pink))',
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        float: {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '33%': { transform: 'translate(50px, -50px) scale(1.1)' },
            '66%': { transform: 'translate(-30px, 30px) scale(0.9)' },
        },
        pulse: {
            '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
            '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'badge-float': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-5px)' },
        },
        'logo-glow': {
            '0%, 100%': { filter: 'drop-shadow(0 0 5px hsl(var(--primary) / 0.5))' },
            '50%': { filter: 'drop-shadow(0 0 15px hsl(var(--primary) / 0.8))' },
        },
        'gradient-shift': {
            '0%, 100%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
        },
        'grid-move': {
            '0%': { transform: 'translate(0, 0)' },
            '100%': { transform: 'translate(14px, 24px)' },
        },
        shimmer: {
            '0%': { transform: 'translateX(-100%) translateY(-100%) rotate(45deg)' },
            '100%': { transform: 'translateX(100%) translateY(100%) rotate(45deg)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float': 'float 20s infinite ease-in-out',
        'pulse': 'pulse 8s ease-in-out infinite',
        'badge-float': 'badgeFloat 3s ease-in-out infinite',
        'logo-glow': 'logoGlow 3s infinite ease-in-out',
        'gradient-shift': 'gradientShift 5s ease infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'shimmer': 'shimmer 3s infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
} satisfies Config;
