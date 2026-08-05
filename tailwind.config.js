/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#007AFF',
          dark: '#0056CC',
          light: '#4DA2FF',
        },
        success: '#34C759',
        danger: '#FF3B30',
        warning: '#FF9500',
        bg: '#F8F9FA',
        card: '#FFFFFF',
        textPrimary: '#1A1A1A',
        textSecondary: '#4A4A4A',
        textMuted: '#666666',
        textLight: '#999999',
      },
    },
  },
  plugins: [],
};
