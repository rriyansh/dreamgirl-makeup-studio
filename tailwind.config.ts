import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      maxWidth: { container: "1280px" },
      colors: {
        cream: "#FFF9FB",
        pinkAccent: "#E31C89",
        pinkSoft: "#FCE8F3",
        gold: "#D49B1A",
        ink: "#1A1418",
        body: "#4A3F45",
        muted: "#786971",
        line: "#F0DCE7",
      },
      fontFamily: {
        brand: ["Cinzel", "Georgia", "serif"],
        heading: ["EB Garamond", "Georgia", "serif"],
        label: ["Montserrat", "system-ui", "sans-serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
