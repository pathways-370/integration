import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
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
      colors: {
        primary: {
          dark: "#1A0089",
          light: "#FFF",
        },
        secondary: {
          dark: "#F3843C",
          light: "rgba(243, 132, 60, 0.2)",
          text: "#D15E13",
        },
        highlight: {
          primary: "#A3C319",
          text: "#C7E643",
        },
        text: {
          dark: "#151314",
          light: "#FAF9F3",
          deactive: "#FFF",
        },
        chrome: {
          bg: "#F1F3F4",
          darkgray: "#595959",
        },
        border: "#D9D9D9",
        "file-border": "rgba(190, 204, 232, 1)",
        "file-text": "#2e2d2d",
      },
      borderRadius: {
        lg: "16px",
        md: "8px",
        sm: "4px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
