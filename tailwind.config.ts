import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#FFFFFF",
          secondary: "#F9FAFB",
          tertiary: "#F3F4F6",
        },
        foreground: {
          DEFAULT: "#111827",
          muted: "#6B7280",
          secondary: "#374151",
        },
        accent: {
          DEFAULT: "#2e066d",
          light: "#4a0f9e",
          dark: "#1f0449",
          subtle: "rgba(46, 6, 109, 0.08)",
        },
        highlight: {
          DEFAULT: "#2e066d",
          light: "#4a0f9e",
        },
        border: {
          DEFAULT: "#E5E7EB",
          light: "#F3F4F6",
        },
      },
      backgroundImage: {
        "gradient-subtle": "linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)",
      },
      boxShadow: {
        "subtle-glow": "0 0 30px rgba(139, 92, 246, 0.2)",
        "card": "0 2px 8px rgba(0, 0, 0, 0.08)",
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
