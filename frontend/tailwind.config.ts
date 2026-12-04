
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#101B35",
          blue: "#3157D5",
          indigo: "#6258E8",
          light: "#EAF0FF"
        },

        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F5F7FC"
        },

        success: "#16A37A",
        gold: "#E8AD45",

        slate: {
          850: "#24334D"
        }
      },

      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "sans-serif"
        ]
      },

      boxShadow: {
        soft: "0 4px 24px rgba(16, 27, 53, 0.06)",
        elevated: "0 16px 48px rgba(16, 27, 53, 0.10)"
      },

      borderRadius: {
        "4xl": "2rem"
      },

      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "float": "float 5s ease-in-out infinite"
      },

      keyframes: {
        fadeIn: {
          "0%": {
            opacity: "0",
            transform: "translateY(16px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },

        float: {
          "0%, 100%": {
            transform: "translateY(0)"
          },
          "50%": {
            transform: "translateY(-10px)"
          }
        }
      }
    }
  },

  plugins: [
    require("@tailwindcss/forms")
  ]
};

export default config;
