# 图片生成工具

## 概述
基于PRD文档开发的网页工具，支持图片上传、参数设置和生成带有切割感文字的图片。

## 文件结构
- `index.html`: 主页面
- `style.css`: 样式文件
- `script.js`: 脚本逻辑
- `package.json`: 依赖管理（可选）

## 运行说明
1. 直接在浏览器打开 `index.html` 文件进行测试（适用于静态内容）。
2. 如果需要本地服务器（推荐避免CORS问题，虽本项目无此 issue）：
   - 确保Node.js安装。
   - 运行 `npm install` 安装 http-server。
   - 运行 `npm start` 启动服务器，访问 http://localhost:8000。
3. 或者使用Python（如果安装）：`python -m http.server 8000`。

## 使用
- 上传图片。
- 设置参数和添加文字。
- 生成并下载图片。