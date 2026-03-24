/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 主色调
        accent: {
          primary: '#6366f1',
          secondary: '#8b5cf6',
          gold: '#f59e0b',
          cyan: '#06b6d4',
          emerald: '#10b981',
          rose: '#f43f5e',
          orange: '#f97316',
        },
        // 背景色
        bg: {
          primary: '#0d0d12',
          secondary: '#16161d',
          tertiary: '#1e1e28',
          elevated: '#252532',
        },
        // 文字色
        text: {
          primary: '#e8e8ed',
          secondary: '#9090a0',
          muted: '#5c5c6e',
        },
        // Agent 主题色
        agent: {
          commander: '#f59e0b',
          planner: '#06b6d4',
          researcher: '#8b5cf6',
          coder: '#10b981',
          designer: '#f97316',
          executor: '#f43f5e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
