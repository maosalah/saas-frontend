/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  safelist: [
    {
      pattern: /(bg|text|border)-(login|register|primary|secondary|accent)/,
    },
  ],
  theme: {
    extend: {
   
      colors: {
        primary: {
          100: "var(--primary-color-100)",
          200: "var(--primary-color-200)",
          300: "var(--primary-color-300)",
          400: "var(--primary-color-400)",
          500: "var(--primary-color-500)",
          600: "var(--primary-color-600)",
          700: "var(--primary-color-700)",
          800: "var(--primary-color-800)",
          900: "var(--primary-color-900)",
        },
        secondary: {
          100: "var(--secondary-color-100)",
          200: "var(--secondary-color-200)",
          300: "var(--secondary-color-300)",
          400: "var(--secondary-color-400)",
          500: "var(--secondary-color-500)",
          600: "var(--secondary-color-600)",
          700: "var(--secondary-color-700)",
          800: "var(--secondary-color-800)",
          900: "var(--secondary-color-900)",
        },

        accent: {
          100: "var(--accent-color-100)",
          200: "var(--accent-color-200)",
          300: "var(--accent-color-300)",
          400: "var(--accent-color-400)",
          500: "var(--accent-color-500)",
          600: "var(--accent-color-600)",
          700: "var(--accent-color-700)",
          800: "var(--accent-color-800)",
          900: "var(--accent-color-900)",
        },

        // gray: {
        //   100: "var(--dark-color-100)",
        //   200: "var(--dark-color-200)",
        //   300: "var(--dark-color-300)",
        //   400: "var(--dark-color-400)",
        //   500: "var(--dark-color-500)",
        //   600: "var(--dark-color-600)",
        //   700: "var(--dark-color-700)",
        //   800: "var(--dark-color-800)",
        //   900: "var(--dark-color-900)",
        // },

        login: 
        {
          100: "var(--login-color-100)",
          200: "var(--login-color-200)",
          300: "var(--login-color-300)",
          400: "var(--login-color-400)",
          500: "var(--login-color-500)",
          600: "var(--login-color-600)",
          700: "var(--login-color-700)",
          800: "var(--login-color-800)",
          900: "var(--login-color-900)",
        },
        register: {
          100: "var(--register-color-100)",
          200: "var(--register-color-200)",
          300: "var(--register-color-300)",
          400: "var(--register-color-400)",
          500: "var(--register-color-500)",
          600: "var(--register-color-600)",
          700: "var(--register-color-700)",
          800: "var(--register-color-800)",
          900: "var(--register-color-900)",
        },
      },
    },
  },
  plugins: [],
};
