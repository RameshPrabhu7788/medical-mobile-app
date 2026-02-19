/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E6BFF", // Approx from screenshot
        secondary: "#EBF3FF", // Light blue bg
        text: "#1F2937", // Dark gray text
        muted: "#9CA3AF", // Light gray text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Assuming Inter or similar
      },
    },
  },
  plugins: [],
}
