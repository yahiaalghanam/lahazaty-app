import type { Config } from "tailwindcss";

// Mapped directly from /15. Design Tokens in the Lahazaty UX package —
// keep this file and that doc's JSON block in sync when either changes.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#211A16",
        parchment: { DEFAULT: "#FBF7F1", dim: "#F3ECE0" },
        bronze: { DEFAULT: "#A9793C", dim: "#E4D3B8" },
        plum: { DEFAULT: "#5B2333", deep: "#401726" },
        sage: { DEFAULT: "#4B6455", dim: "#DCE6DE" },
        rust: { DEFAULT: "#9C4A3B", dim: "#F1DCD7" },
        amber: { DEFAULT: "#B08339", dim: "#F1E4C9" },
        neutral: {
          100: "#F3ECE0",
          300: "#E7DFD1",
          500: "#C9BDA9",
          700: "#8A7B65",
          900: "#4A4038",
        },
      },
      fontFamily: {
        "display-ar": ["var(--font-kufi)", "sans-serif"],
        "body-ar": ["var(--font-plex-ar)", "sans-serif"],
        "display-en": ["var(--font-fraunces)", "serif"],
        "body-en": ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: { xs: "4px", sm: "8px", md: "12px", lg: "20px" },
      boxShadow: {
        sm: "0 1px 2px rgba(33,26,22,.06)",
        md: "0 4px 16px rgba(33,26,22,.10)",
        lg: "0 12px 32px rgba(33,26,22,.18)",
      },
      transitionTimingFunction: { brand: "cubic-bezier(.22,1,.36,1)" },
    },
  },
  plugins: [],
};
export default config;
