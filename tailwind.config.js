/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Text and dark surfaces
        navy: { DEFAULT: '#101b3b', line: '#33406b', edge: '#5a6a9c', text: '#c3cfee' },
        // Buttons, links and selected times
        brand: { DEFAULT: '#1d4ed8', dark: '#1a43b8' },
        // Page background and hover tints
        mist: { DEFAULT: '#e9eefb', hover: '#eef3fd' },
        soft: '#3d4865',
        muted: '#4a5570',
        // Borders, from lightest to darkest
        line: '#dde3ee',
        edge: '#c5cede',
        slot: '#9fb2dd',
        field: '#8794b0',
      },
      fontFamily: {
        sans: ['"Onest Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        control: '10px',
        button: '12px',
        panel: '18px',
      },
      maxWidth: {
        page: '1200px',
      },
    },
  },
  plugins: [],
}
