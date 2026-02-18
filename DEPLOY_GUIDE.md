# 🚀 网站部署指南

## 方法一：使用 GitHub Token 自动部署（推荐）

### 步骤 1：获取 GitHub Token

1. 访问 https://github.com/settings/tokens
2. 点击 **"Generate new token (classic)"**
3. 勾选 **"repo"** 权限（完整仓库访问）
4. 点击 **"Generate token"**
5. **立即复制 token**（只显示一次！）

### 步骤 2：创建 GitHub 仓库

1. 访问 https://github.com/new
2. Repository name: `fangjiarui.github.io`
3. 选择 **Public**
4. 勾选 **"Add a README file"**
5. 点击 **Create repository**

### 步骤 3：部署网站

**方式 A - 在服务器上部署（推荐）：**

```bash
# SSH 登录到你的服务器
ssh root@118.145.160.193

# 设置 GitHub Token
export GIT_KEY="ghp_xxxxxxxxxxxxxxxxxxxx"

# 进入网站目录
cd /root/.openclaw/workspace/personal-website

# 运行部署脚本
bash deploy.sh
```

**方式 B - 下载到本地部署：**

```bash
# 在你的本地电脑执行

# 1. 下载网站文件
scp -r root@118.145.160.193:/root/.openclaw/workspace/personal-website ./

# 2. 进入目录
cd personal-website

# 3. 设置 GitHub Token
export GIT_KEY="你的_GitHub_Token"

# 4. 运行部署
bash deploy.sh
```

---

## 方法二：手动部署（备用）

如果不想使用脚本，可以手动部署：

```bash
# 1. 进入网站目录
cd /root/.openclaw/workspace/personal-website

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "Initial commit"

# 5. 添加远程仓库（使用 Token）
git remote add origin https://fangjiarui:你的_GitHub_Token@github.com/fangjiarui/fangjiarui.github.io.git

# 6. 推送到 GitHub
git push -u origin main
```

---

## 方法三：使用 GitHub Desktop（最简单）

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. 登录你的 GitHub 账号
3. 克隆 `fangjiarui/fangjiarui.github.io` 仓库到本地
4. 将 `/root/.openclaw/workspace/personal-website` 的文件复制到本地仓库
5. 在 GitHub Desktop 中填写提交信息，点击 **Commit** 和 **Push**

---

## ✅ 验证部署

部署完成后，访问：

**https://fangjiarui.github.io**

如果看到炫酷的 3D 动画个人网站，说明部署成功！🎉

---

## ❓ 常见问题

### Q1: 提示 "GIT_KEY 环境变量未设置"
**解决**: 确保执行了 `export GIT_KEY="你的Token"`

### Q2: 提示 "Repository not found"
**解决**: 需要在 GitHub 上创建 `fangjiarui.github.io` 仓库

### Q3: 推送失败 "Permission denied"
**解决**: 
- 检查 Token 是否有 `repo` 权限
- 检查 Token 是否过期
- 重新生成 Token

### Q4: 网站 404
**解决**: 
- 等待 2-5 分钟让 GitHub Pages 生效
- 检查仓库设置中是否启用了 GitHub Pages
- 确保推送到了 `main` 或 `master` 分支

### Q5: 样式错乱或没有动画
**解决**: 
- 强制刷新浏览器: `Ctrl + Shift + R` (Windows) 或 `Cmd + Shift + R` (Mac)
- 清除浏览器缓存
- 使用无痕模式测试

---

## 📞 需要帮助？

如果遇到问题，可以：
1. 检查上面的常见问题解答
2. 查看部署脚本的详细输出
3. 访问 [GitHub Pages 文档](https://docs.github.com/en/pages)

祝部署顺利！🚀
