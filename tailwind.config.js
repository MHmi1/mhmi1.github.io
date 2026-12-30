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
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        navy: {
          50: "#F0F5FA",
          100: "#DCE6F2",
          200: "#B8CEE5",
          300: "#8EB1D5",
          400: "#4F83B1",
          500: "#1D5B82",
          600: "#184D71",
          700: "#144061",
          800: "#0F2A4A",
          900: "#091B33",
        },
        surface: {
          light: "#FAFBFD",
          dark: "#0B1120",
          cardDark: "#111827",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 42, 74, 0.04), 0 8px 24px -12px rgba(15, 42, 74, 0.12)",
        card: "0 2px 10px -2px rgba(15, 42, 74, 0.06), 0 12px 32px -16px rgba(15, 42, 74, 0.14)",
      },
    },
  },
  plugins: [],
};
