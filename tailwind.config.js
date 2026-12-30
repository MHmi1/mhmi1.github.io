/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Newsreader"', "Georgia", "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: {
          DEFAULT: "#F9F7F2",
          alt: "#F1EDE4",
          card: "#FDFCFA",
        },
        obsidian: {
          DEFAULT: "#0B1219",
          alt: "#111B25",
          elevated: "#15222E",
        },
        ink: {
          DEFAULT: "#14181F",
          muted: "#4F5763",
          subtle: "#78808C",
          dark: "#F0EEE9",
          darkMuted: "#A5B0BD",
          darkSubtle: "#707E8E",
        },
        rule: {
          DEFAULT: "#E3DDD2",
          strong: "#CFC7B9",
          dark: "#1E2B38",
          darkStrong: "#2B3C4E",
        },
        copper: {
          DEFAULT: "#A8582A",
          hover: "#88431C",
          light: "#D98D54",
          soft: "#F5EAE2",
        },
        slateAccent: {
          DEFAULT: "#18455A",
          dark: "#77B1C9",
        },
      },
      boxShadow: {
        book: "0 14px 32px -12px rgba(11, 18, 25, 0.38), 0 2px 6px rgba(11, 18, 25, 0.14)",
        editorial: "0 1px 2px rgba(20, 24, 31, 0.05)",
      },
    },
  },
  plugins: [],
};
