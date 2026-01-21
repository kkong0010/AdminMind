/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 背景色
        'bg-primary': '#F8F6F3',
        'bg-secondary': '#FEFDFB',
        'bg-tertiary': '#F0EDE8',

        // 主色调（行政场景）
        'admin': {
          DEFAULT: '#4A7C8C',
          light: '#6B9BAA',
          lighter: '#E8F1F4',
          dark: '#3A6373',
        },

        // 状态色
        'success': { DEFAULT: '#7BA882', light: '#E8F4EA', dark: '#5E8A65' },
        'warning': { DEFAULT: '#E8A87C', light: '#FBF0E8', dark: '#D89563' },
        'error': { DEFAULT: '#D37B7B', light: '#F9E8E8', dark: '#C06363' },
        'info': { DEFAULT: '#7BA8C8', light: '#E8F2F9', dark: '#5F8FB5' },

        // 文本色
        'text-primary': '#2C2C2C',
        'text-secondary': '#666666',
        'text-tertiary': '#999999',
        'text-disabled': '#CCCCCC',

        // 边框色
        'border-light': '#E8E8E8',
        'border': '#D4D4D4',
        'border-dark': '#B8B8B8',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
        DEFAULT: '0 2px 8px rgba(0, 0, 0, 0.08)',
        md: '0 4px 12px rgba(0, 0, 0, 0.08)',
        lg: '0 8px 24px rgba(0, 0, 0, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '400ms',
      },
    },
  },
  plugins: [],
}
