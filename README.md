# 林承列 - AI 产品经理作品集

一个现代化、高级感的个人作品集网站，采用 Vue3 + Tailwind CSS 构建。

## 设计特色

- 🎨 **高级质感**：苹果风格设计，Notion/Linear 质感
- 🌊 **瀑布流布局**：错落有致的卡片排列
- ✨ **流畅动画**：渐入、悬浮、滚动动画
- 📱 **响应式设计**：完美适配各种设备
- 🚀 **零依赖交互**：无需点击，通过浏览获取信息

## 技术栈

- **前端框架**：Vue 3 (Composition API)
- **样式方案**：Tailwind CSS
- **构建工具**：Vite
- **设计风格**：iOS 风格配色 + 渐变效果

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000 查看效果

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
portfolio/
├── src/
│   ├── components/          # 组件目录
│   │   ├── HeroSection.vue          # 首屏英雄区域
│   │   ├── MetricCard.vue           # 数据指标卡片
│   │   ├── MasonryGrid.vue          # 瀑布流网格布局
│   │   ├── CoreCompetenciesCard.vue # 核心能力卡片
│   │   ├── ExperienceCard.vue       # 工作经历卡片
│   │   ├── ProjectCard.vue          # 项目经历卡片
│   │   ├── SkillCard.vue            # 技能栈卡片
│   │   ├── ToolGrid.vue             # 工具网格
│   │   ├── EducationCard.vue        # 教育背景卡片
│   │   └── ContactSection.vue       # 联系方式区域
│   ├── data/
│   │   └── profileData.js           # 个人数据配置
│   ├── App.vue                      # 根组件
│   ├── main.js                      # 入口文件
│   └── style.css                    # 全局样式
├── index.html                       # HTML 模板
├── package.json                     # 项目配置
├── vite.config.js                   # Vite 配置
├── tailwind.config.js               # Tailwind 配置
└── postcss.config.js                # PostCSS 配置
```

## 自定义内容

所有个人数据都在 `src/data/profileData.js` 中配置，包括：

- 个人信息
- 工作经历
- 项目经验
- 技能栈
- 教育背景
- 联系方式

修改该文件即可更新网站内容。

## 设计亮点

### 1. 瀑布流布局
采用 CSS Grid 实现真正的瀑布流效果，卡片大小错落有致。

### 2. 流畅动画
- 页面加载时卡片渐入动画
- 数字滚动增长效果
- 卡片悬浮微交互
- 背景渐变流动动画
- 滚动时卡片进入视野动画

### 3. 高级配色
- iOS 系统配色方案
- 浅绿色和浅彩虹渐变点缀
- 白底 + 柔和阴影
- 玻璃态卡片效果

### 4. 响应式设计
- 移动端：单列布局
- 平板：双列布局
- 桌面：三列瀑布流布局

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## License

MIT