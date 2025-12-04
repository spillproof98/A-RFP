import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "#00C2A8",
          purple: "#6C5CE7",
          purple600: "#5A4BE2"
        },
        muted: "#64748B"
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg,#6C5CE7,#00C2A8)"
      },
      boxShadow: {
        card: "0 10px 30px rgba(15,23,42,0.06)"
      }
    }
  },
  plugins: []
};

export default config;
