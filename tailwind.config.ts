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
        soil:    "#2C1A0E",
        bark:    "#4A2C12",
        amber:   "#D4700A",
        harvest: "#E8A020",
        sage:    "#5A7A3A",
        leaf:    "#7AB648",
        mist:    "#F2EDE4",
        cream:   "#FAF7F2",
        "text-main":  "#1C1208",
        "text-muted": "#7A6550",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans:  ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
