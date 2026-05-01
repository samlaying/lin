/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Swiss Modernism 2.0 专业配色系统
        'primary': '#18181B',          // 主文字 - 深黑
        'on-primary': '#FFFFFF',       // 主文字上的白色
        'secondary': '#3F3F46',        // 次要文字 - 中灰
        'on-secondary': '#FFFFFF',     // 次要文字上的白色
        'accent': '#2563EB',           // 强调色 - 专业蓝
        'on-accent': '#FFFFFF',        // 强调色上的白色
        'background': '#FAFAFA',       // 背景 - 浅灰
        'foreground': '#09090B',       // 前景 - 深黑
        'surface': '#FFFFFF',          // 卡片表面 - 纯白
        'on-surface': '#09090B',       // 表面上的文字
        'muted': '#E8ECF0',            // 静音色
        'on-muted': '#64748B',         // 静音色上的文字
        'border': '#E4E4E7',           // 边框 - 淡灰
        'destructive': '#DC2626',      // 破坏性操作 - 红色
        'on-destructive': '#FFFFFF',   // 破坏性按钮上的白色
        'ring': '#18181B',             // 焦点环颜色

        // 保留一些基础颜色用于特殊用途
        'success': '#22C55E',          // 成功 - 绿色
        'warning': '#F59E0B',          // 警告 - 橙色
        'info': '#3B82F6',             // 信息 - 蓝色
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'loading-skeleton': 'loadingSkeleton 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundSize: {
        '200': '200% 200%',
      },
    },
  },
  plugins: [],
}