import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium luxury palette
        ivory: {
          50: '#FFFEFD',
          100: '#FEF8F5',
          200: '#FDF0EB',
          300: '#FBE1D8',
          400: '#F8CCBE',
          500: '#F4B09E',
          600: '#ED8E76',
          700: '#E36B52',
          800: '#C75240',
          900: '#A34236',
        },
        blush: {
          50: '#FDF8F9',
          100: '#FAEBED',
          200: '#F3D1D8',
          300: '#EAB3BE',
          400: '#DD8A95',
          500: '#CE6773',
          600: '#B84E5A',
          700: '#963D48',
          800: '#79343E',
          900: '#632E35',
        },
        rose: {
          50: '#FDF8FA',
          100: '#FAEEF3',
          200: '#F2D5E0',
          300: '#E7B0C7',
          400: '#DA85A5',
          500: '#CA5D84',
          600: '#B04169',
          700: '#903255',
          800: '#742C46',
          900: '#5E273A',
        },
        champagne: {
          50: '#FEFEF8',
          100: '#FDFCEF',
          200: '#FAF6D9',
          300: '#F5ECB8',
          400: '#EFDF8E',
          500: '#E8D065',
          600: '#D4B84A',
          700: '#AC943B',
          800: '#8A7533',
          900: '#705E2E',
        },
        charcoal: {
          50: '#F4F3F2',
          100: '#E4E2E0',
          200: '#C9C6C3',
          300: '#A8A39F',
          400: '#88827D',
          500: '#6D6661',
          600: '#57514D',
          700: '#46413E',
          800: '#3A3633',
          900: '#2D2A27',
          950: '#1A1816',
        },
        // Semantic colors
        primary: {
          DEFAULT: '#B84E5A',
          light: '#CE6773',
          dark: '#963D48',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#D4B84A',
          light: '#E8D065',
          dark: '#AC943B',
          foreground: '#1A1816',
        },
        background: '#FFFEFD',
        surface: '#FEF8F5',
        'surface-elevated': '#FFFFFF',
        text: {
          primary: '#1A1816',
          secondary: '#46413E',
          muted: '#88827D',
          inverse: '#FFFFFF',
        },
        border: {
          DEFAULT: '#F0ECE8',
          light: '#F5F1ED',
          dark: '#E4E2E0',
        },
        focus: '#B84E5A',
        error: '#C75240',
        success: '#6B8E5A',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '600' }],
        'display-lg': ['clamp(2.75rem, 6vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '600' }],
        'display-md': ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-sm': ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        'heading-xl': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '500' }],
        'heading-lg': ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '500' }],
        'heading-md': ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.35', letterSpacing: '0', fontWeight: '500' }],
        'heading-sm': ['clamp(1rem, 1.5vw, 1.25rem)', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.7', letterSpacing: '0', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em', fontWeight: '500' }],
        'overline': ['0.7rem', { lineHeight: '1.5', letterSpacing: '0.1em', fontWeight: '600', textTransform: 'uppercase' }],
      },
      spacing: {
        'space-0': '0',
        'space-1': '0.125rem',  // 2px
        'space-2': '0.25rem',   // 4px
        'space-3': '0.375rem',  // 6px
        'space-4': '0.5rem',    // 8px
        'space-5': '0.625rem',  // 10px
        'space-6': '0.75rem',   // 12px
        'space-8': '1rem',      // 16px
        'space-10': '1.25rem',  // 20px
        'space-12': '1.5rem',   // 24px
        'space-16': '2rem',     // 32px
        'space-20': '2.5rem',   // 40px
        'space-24': '3rem',     // 48px
        'space-32': '4rem',     // 64px
        'space-40': '5rem',     // 80px
        'space-48': '6rem',     // 96px
        'space-56': '7rem',     // 112px
        'space-64': '8rem',     // 128px
      },
      maxWidth: {
        'container': '1240px',
        'container-narrow': '1080px',
        'container-wide': '1440px',
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(26, 24, 22, 0.06), 0 4px 16px -4px rgba(26, 24, 22, 0.04)',
        'medium': '0 4px 16px -4px rgba(26, 24, 22, 0.08), 0 8px 32px -8px rgba(26, 24, 22, 0.06)',
        'large': '0 8px 32px -8px rgba(26, 24, 22, 0.1), 0 16px 64px -16px rgba(26, 24, 22, 0.08)',
        'xl': '0 16px 48px -12px rgba(26, 24, 22, 0.12), 0 24px 80px -24px rgba(26, 24, 22, 0.1)',
        'inner-soft': 'inset 0 2px 4px -2px rgba(26, 24, 22, 0.06)',
        'focus': '0 0 0 3px rgba(184, 78, 90, 0.25)',
      },
      transitionDuration: {
        'fast': '150ms',
        'DEFAULT': '250ms',
        'slow': '350ms',
        'slower': '500ms',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-in-out-expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-out': 'fadeOut 0.3s ease-in forwards',
        'slide-up': 'slideUp 0.6s ease-out-expo forwards',
        'slide-down': 'slideDown 0.5s ease-out-expo forwards',
        'slide-left': 'slideLeft 0.6s ease-out-expo forwards',
        'slide-right': 'slideRight 0.6s ease-out-expo forwards',
        'scale-in': 'scaleIn 0.4s ease-out-expo forwards',
        'reveal-up': 'revealUp 0.8s ease-out-expo forwards',
        'text-reveal': 'textReveal 0.8s ease-out-expo forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        revealUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        textReveal: {
          '0%': { opacity: '0', transform: 'translateY(1.2em)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      screens: {
        'xs': '360px',
        'sm': '480px',
        'md': '640px',
        'lg': '768px',
        'xl': '1024px',
        '2xl': '1280px',
        '3xl': '1440px',
        '4xl': '1920px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',    // 20px mobile
          sm: '1.5rem',          // 24px tablet
          lg: '2rem',            // 32px desktop
          xl: '3.5rem',          // 56px large desktop
          '2xl': '5rem',         // 80px extra large
        },
      },
    },
  },
  plugins: [],
} satisfies Config;