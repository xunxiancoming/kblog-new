# KBlog 个人博客

一个基于 Next.js、TypeScript 和 Tailwind CSS 构建的现代化个人博客网站。

## ✨ 特性

- 🚀 基于 Next.js 14 构建，支持 App Router
- 🎨 使用 Tailwind CSS 实现响应式设计
- 🧩 集成 shadcn/ui 组件库
- 📱 完全响应式设计，支持手机、平板和桌面设备
- 📝 支持 Markdown 渲染的博客文章
- 🔍 全文搜索功能
- 👤 个人信息展示页面
- 💼 项目作品展示页面

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI 组件**: shadcn/ui
- **Markdown**: react-markdown + remark-gfm
- **字体**: Geist Sans & Geist Mono

## 📦 安装

确保你的开发环境已安装 Node.js 20.9.0 或更高版本。

```bash
# 克隆项目
git clone <repository-url>
cd kblog

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

## 📁 项目结构

```
src/
├── app/                    # App Router 页面
│   ├── about/             # 关于我页面
│   ├── blog/              # 博客相关页面
│   │   └── [slug]/       # 动态路由：博客详情页
│   ├── projects/          # 作品展示页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── ui/               # shadcn/ui 组件
│   ├── Header.tsx         # 头部导航组件
│   ├── Footer.tsx         # 页脚组件
│   └── BlogCard.tsx       # 博客卡片组件
└── lib/                   # 工具函数
    └── utils.ts           # 通用工具函数
```

## 🎯 主要功能

### 博客系统

- 博客文章列表展示
- 文章详情页面，支持 Markdown 渲染
- 文章标签分类
- 上一篇/下一篇导航
- 评论系统（UI 已实现，后端待开发）

### 个人展示

- 个人信息页面，包含头像、联系方式等
- 项目作品展示，支持技术栈标签和项目链接
- 响应式设计，适配各种设备

### 搜索功能

- 全局搜索框，支持文章搜索（UI 已实现）

## 🚀 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署完成

### 其他部署方式

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 🎨 自定义

### 修改个人信息

编辑 `src/app/about/page.tsx` 文件来更新个人信息。

### 修改项目列表

编辑 `src/app/projects/page.tsx` 文件来更新展示的项目。

### 修改博客数据

编辑 `src/app/page.tsx` 中的模拟数据来更新博客列表。

### 添加自定义样式

在 `src/app/globals.css` 中添加自定义 CSS 类。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🔗 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [shadcn/ui 文档](https://ui.shadcn.com)
- [React Markdown 文档](https://github.com/remarkjs/react-markdown)
