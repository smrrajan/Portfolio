/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#ff6b00",
        ink: "#171717",
        muted: "#777777"
      },
      boxShadow: {
        soft: "0 12px 40px rgba(20, 20, 20, 0.06)"
      }
    }
  },
  plugins: []
};
