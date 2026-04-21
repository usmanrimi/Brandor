import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-background": "#001f26",
              "tertiary-fixed-dim": "#ffb782",
              "tertiary-container": "#5c2d00",
              "on-primary": "#ffffff",
              "surface-container-high": "#cbeef8",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed": "#301400",
              "on-tertiary-container": "#f88510",
              "on-surface-variant": "#43474e",
              "on-secondary-fixed-variant": "#004e5a",
              "error-container": "#ffdad6",
              "secondary": "#206774",
              "primary-fixed": "#d3e4ff",
              "on-surface": "#001f26",
              "on-secondary": "#ffffff",
              "on-primary-fixed-variant": "#27486f",
              "surface-variant": "#c6e8f2",
              "outline-variant": "#c3c6cf",
              "on-error-container": "#93000a",
              "on-primary-fixed": "#001c38",
              "inverse-surface": "#12353c",
              "outline": "#73777f",
              "surface-container-highest": "#c6e8f2",
              "surface-bright": "#f0fbff",
              "secondary-container": "#a9eaf9",
              "surface-container-low": "#dff8ff",
              "on-tertiary-fixed-variant": "#703800",
              "surface-tint": "#406088",
              "surface": "#f0fbff",
              "secondary-fixed-dim": "#90d1df",
              "on-secondary-fixed": "#001f25",
              "inverse-primary": "#a8c9f6",
              "primary-fixed-dim": "#a8c9f6",
              "inverse-on-surface": "#d7f6ff",
              "secondary-fixed": "#acedfc",
              "background": "#f0fbff",
              "surface-container-lowest": "#ffffff",
              "on-error": "#ffffff",
              "on-secondary-container": "#266b78",
              "on-primary-container": "#86a6d2",
              "surface-dim": "#bde0ea",
              "primary-container": "#173b61",
              "tertiary-fixed": "#ffdcc5",
              "tertiary": "#3c1b00",
              "error": "#ba1a1a",
              "surface-container": "#d1f4fe",
              "primary": "#002546"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "fontFamily": {
              "headline": ["Manrope", "sans-serif"],
              "body": ["Plus Jakarta Sans", "sans-serif"],
              "label": ["Plus Jakarta Sans", "sans-serif"]
      }
    },
  },
  plugins: [
    forms,
    containerQueries
  ],
}
