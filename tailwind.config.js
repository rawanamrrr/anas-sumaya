module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // hero: ivory plaster with nude and antique gold
        hero: { ink: "#5f4234", soft: "#866351", gold: "#a97e62" },
        // Calm white, alabaster, soft nude & muted champagne gold from the venue drapes, roses & candles
        silk: "#faf7f2",
        ivory: "#ffffff",
        nude: {
          50: "#f7f1ea",
          100: "#f1e7dc",
          200: "#e6d6c6",
          300: "#d6beaa",
          400: "#c2a389",
        },
        champagne: {
          DEFAULT: "#bfa07a",
          light: "#dcc6a8",
          dark: "#9a7a56",
        },
        espresso: {
          DEFAULT: "#43342a",
          soft: "#6b5849",
          muted: "#95806f",
        },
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
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: [
          '"El Messiri"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        amiri: ['"Amiri"', '"Arabic Typesetting"', "serif"],
        ruqaa: ['"Aref Ruqaa"', '"Arabic Typesetting"', "serif"],
        messiri: ['"El Messiri"', "Tahoma", "sans-serif"],
      },
      boxShadow: {
        atelier: "0 24px 70px -28px rgba(96, 70, 48, 0.16)",
        card: "0 14px 40px -20px rgba(96, 70, 48, 0.14)",
      },
      keyframes: {
        "float-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "candle-breathe": {
          "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
      animation: {
        "float-soft": "float-soft 6s ease-in-out infinite",
        "candle-breathe": "candle-breathe 3.8s ease-in-out infinite",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
