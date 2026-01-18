/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",          // all HTML files in root
    "./**/*.html",       // all HTML files in subfolders
    "./**/*.js"          // optional: JS files if you use class names dynamically
  ],
  theme: {

    extend: {
      fontFamily: {
        lato: ['Lato', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        dancing: ['Dancing Script', 'cursive'],
      },
    },
  },
  plugins: [],
}
// --Lato: "Lato";
// --D - C: "Dancing+Script";
// --Poppins: "Poppins"