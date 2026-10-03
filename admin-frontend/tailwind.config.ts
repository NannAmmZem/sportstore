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
        admin: {
          bg: "#0f141b",
          panel: "#171e28",
          line: "#2a3442",
          text: "#eef2f6",
          mute: "#9aa7b5",
          accent: "#c8f135",
        },
      },
      fontFamily: {
        sans: ["var(--font-admin)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
