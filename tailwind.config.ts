import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        plum: "#985274",
        peach: "#ee9374",
        lilac: "#f1cffc",
        forest: "#445d5a"
      },
      fontFamily: { stolzl: ["Stolzl", "sans-serif"], gloy: ["Gloy Display", "serif"] }
    }
  },
  plugins: []
} satisfies Config;
