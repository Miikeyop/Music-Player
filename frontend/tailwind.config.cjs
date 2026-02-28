/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        dark: "#020617",
        "dark-elevated": "#020617",
        "dark-card": "#020617",
        accent: "#1DB954"
      },
      boxShadow: {
        soft: "0 10px 40px rgba(0,0,0,0.6)"
      }
    }
  },
  plugins: []
};
