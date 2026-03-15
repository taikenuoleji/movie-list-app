# 我的追剧清单（Movie List Manager）
一个轻量级、现代化的观影管理工具，支持添加/删除影视条目、标记观看状态，采用前后端分离架构，前端交互友好，后端提供 RESTful API 接口。

## 📌 项目亮点
- 极简现代 UI：深色模式 + 响应式布局，适配手机/电脑
- 完整交互：支持增删改查（CRUD）+ 状态切换
- 前后端分离：前端原生 JS 调用后端接口，无框架依赖
- 轻量易部署：后端基于 Node + Express，无需数据库（内存存储）

## 🛠 技术栈
### 前端
- HTML5 + CSS3（Flex 布局、响应式）
- JavaScript（原生 Fetch API、异步请求、DOM 操作）
### 后端
- Node.js + Express（RESTful API 开发）
- CORS 跨域处理

## ✨ 核心功能
1. **添加影视条目**：输入名称即可添加到清单
2. **标记观看状态**：一键切换「已看/未看」，已看条目自动加删除线
3. **删除条目**：支持移除不需要的影视信息
4. **数据实时同步**：操作后自动刷新列表，无需手动刷新页面

## 🚀 快速启动
### 1. 克隆仓库
```bash
git clone https://github.com/taikenuoleji/movie-list-app.git
cd movie-list-app
