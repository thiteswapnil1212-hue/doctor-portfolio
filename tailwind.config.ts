import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: "#0F766E", dark: "#134E4A" },
        gold: "#C9A86A",
        ink: "#1E293B",
        muted: "#64748B",
      },
      boxShadow: { soft: "0 18px 50px rgba(15, 23, 42, 0.07)" },
    },
  },
  plugins: [],
};

export default config;
