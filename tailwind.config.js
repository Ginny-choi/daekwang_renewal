/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#505B1D",
          deep: "#0f3d21",
          light: "#1b6b3a",
        },
        ink: {
          DEFAULT: "#141a16",
          soft: "#3d4642",
        },
        line: "#e6e9e7",
      },
      fontFamily: {
        sans: [
          '"Pretendard"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Malgun Gothic"',
          '"Apple SD Gothic Neo"',
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
