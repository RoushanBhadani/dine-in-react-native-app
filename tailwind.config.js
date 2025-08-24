/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{
        PRIMARY:"#f49b33",
        SECONDARY:"#2b2b2b"
      },
      dark:{
        shade:{
          100:"#5f5f5f"
        }
      }
    },
  },
  plugins: [],
}