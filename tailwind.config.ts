import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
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
        fredoka: ['Fredoka', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        magic: {
          purple: "hsl(var(--magic-purple))",
          "purple-glow": "hsl(var(--magic-purple-glow))",
          blue: "hsl(var(--celestial-blue))",
          "blue-glow": "hsl(var(--celestial-blue-glow))",
          golden: "hsl(var(--golden))",
          "golden-glow": "hsl(var(--golden-glow))",
          lilac: "hsl(var(--lilac-soft))",
        },
        heart: {
          full: "hsl(var(--heart-red))",
          empty: "hsl(var(--heart-empty))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-heart": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.2)" },
        },
        "coin-spin": {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(360deg)" },
        },
        "dice-shake": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-15deg)" },
          "75%": { transform: "rotate(15deg)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0", transform: "scale(0)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 3s ease-in-out infinite",
        "pulse-heart": "pulse-heart 0.5s ease-in-out",
        "coin-spin": "coin-spin 0.6s ease-out",
        "dice-shake": "dice-shake 0.1s ease-in-out infinite",
        sparkle: "sparkle 1s ease-in-out infinite",
      },
      fontSize: {
        'game-sm': ['1.125rem', { lineHeight: '1.5' }],
        'game-base': ['1.25rem', { lineHeight: '1.6' }],
        'game-lg': ['1.5rem', { lineHeight: '1.5' }],
        'game-xl': ['2rem', { lineHeight: '1.4' }],
        'game-2xl': ['2.5rem', { lineHeight: '1.3' }],
        'game-3xl': ['3rem', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
