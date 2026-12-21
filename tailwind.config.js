const path = require("path");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, "app/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "components/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "src/**/*.{js,ts,jsx,tsx,mdx}"),
  ],
  theme: {
    extend: {
      // Les noms historiques des classes, recâblés sur les couleurs de la maquette (mêmes valeurs que :root dans app/globals.css).
      // Des hex et non des var() : Tailwind 3 ne sait appliquer une opacité (text-navy-50/80) qu'à une couleur littérale.
      colors: {
        navy: {
          DEFAULT: "#050c1a", // --nuit
          50: "#d3deee", // --lu
          100: "#d3deee",
          200: "#a9b8d0", // --gris-nuit
          300: "#a9b8d0",
          700: "#0d1f3c", // --navy
          800: "#071122", // --fond
          900: "#050c1a",
        },
        gold: {
          DEFAULT: "#c9a84c", // --or
          light: "#e8c96a", // --or-vif
          400: "#e8c96a",
          dim: "rgba(201,168,76,0.12)",
          glow: "rgba(201,168,76,0.35)",
        },
        bd: {
          DEFAULT: "rgba(255,255,255,0.16)", // --trait
          neutral: "rgba(255,255,255,0.10)", // --trait-doux
        },
        gr: {
          DEFAULT: "#a9b8d0", // --gris-nuit
          2: "#bac7db", // --gris
        },
        // Signaux de la maquette : vert, orange, rouge (et leurs teintes lisibles en texte sur la nuit)
        vert: { DEFAULT: "#4be0a0", clair: "#7debbd" },
        orange: { DEFAULT: "#ff9a3c" },
        rouge: { DEFAULT: "#ff6b64", clair: "#ff8a84" },
      },
      fontFamily: {
        sans: ["var(--sans)"],
        display: ["var(--sans)"],
        mono: ["var(--mono)"],
      },
      maxWidth: {
        page: "1440px",
      },
    },
  },
  plugins: [],
};
