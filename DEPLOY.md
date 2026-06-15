# 菜摊账单 - 部署指南

## 方法一：部署到 Vercel（推荐，最简单）

### 前提条件
- 你需要有一个 GitHub 账号（没有的话去 https://github.com 注册）

### 步骤

1. **把项目上传到 GitHub**
   - 打开 https://github.com/new 创建一个新仓库
   - 仓库名填 `vegetable-bill`，其他不用改，点"Create repository"
   - 在你电脑上打开终端（Windows 用 PowerShell），依次执行：
   ```
   cd 你的项目目录
   git init
   git add .
   git commit -m "菜摊账单"
   git remote add origin https://github.com/你的用户名/vegetable-bill.git
   git push -u origin main
   ```

2. **部署到 Vercel**
   - 打开 https://vercel.com 用 GitHub 账号登录
   - 点击 "Add New" → "Project"
   - 选择你刚创建的 `vegetable-bill` 仓库
   - 所有设置保持默认，点击 "Deploy"
   - 等待1-2分钟，部署完成后会给你一个 HTTPS 网址

3. **在手机上安装**
   - 用安卓手机浏览器打开 Vercel 给你的网址
   - 点击浏览器右上角三个点 → "添加到主屏幕" 或 "安装应用"
   - 桌面出现"菜摊账单"图标，完成！

---

## 方法二：部署到 Netlify（也很简单）

1. 打开 https://app.netlify.com 用 GitHub 登录
2. 点击 "Add new site" → "Import an existing project"
3. 选择 GitHub 上的 `vegetable-bill` 仓库
4. Build command 填：`npm run build`
5. Publish directory 填：`dist`
6. 点击 "Deploy site"
7. 部署完成后用手机浏览器打开网址，添加到主屏幕

---

## 方法三：本地运行（不需要部署）

如果你只想在自己电脑上用：
1. 确保电脑安装了 Node.js（https://nodejs.org 下载安装）
2. 打开终端，进入项目目录
3. 执行 `npm install`
4. 执行 `npm run dev`
5. 浏览器打开 http://localhost:5173 即可使用
