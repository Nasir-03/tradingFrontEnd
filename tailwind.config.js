// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class",
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx,ts,tsx}"
//   ],
//     theme: {
//     extend: {
//       screens: {
//         xs: "360px",   // very small phones
//         sm: "480px",   // phones
//         md: "640px", // small tablets
//         lg: "768px",   // tablets
//         xl: "1024px",  // laptops
//         "2xl": "1280px",  // desktops
//         "3xl": "1536px", // large screens
//         "4xl": "1920px", // ultra-wide monitors
//       },
//     },
//   },
//   plugins: [],
// };






import preset from "./tailwind.preset.js";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],   // 🔥 this rewires Tailwind core
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  plugins: [],
};
