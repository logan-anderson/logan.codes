const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // no dark theme; "class" keeps dark: utilities inert (never follows system setting)
  darkMode: ["class"],
  content: [
    "./components/**/*.ts*",
    "./pages/**/*.ts*",
    "content/**/*.md",
    "data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter var", ...defaultTheme.fontFamily.sans],
        grotesk: [
          "var(--font-grotesk)",
          "Space Grotesk",
          ...defaultTheme.fontFamily.sans,
        ],
        hand: ["var(--font-hand)", "Caveat", "cursive"],
      },
      boxShadow: {
        nb: "8px 8px 0 0 var(--nb-ink)",
        "nb-md": "6px 6px 0 0 var(--nb-ink)",
        "nb-sm": "4px 4px 0 0 var(--nb-ink)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        nb: {
          yellow: "#FFEB3B",
          red: "#FF5252",
          blue: "#2196F3",
          green: "#4CAF50",
          orange: "#FF9800",
          black: "#000000",
          paper: "var(--nb-paper)",
          ink: "var(--nb-ink)",
          surface: "var(--nb-surface)",
          muted: "var(--nb-muted)",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
      },
    },
  },

  variants: {
    extend: {
      fontWeight: ["hover"],
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
    require("tailwindcss-animate"),
  ],
};
