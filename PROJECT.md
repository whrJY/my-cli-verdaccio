
# === 第一步：部署私仓 ===
npm install -g verdaccio
verdaccio  # 启动，默认 http://localhost:4873

# === 第二步：配置并发布 ===
# 2.1 添加用户
npm adduser --registry http://localhost:4873

# 2.2 进入你的 CLI 项目
cd my-cli-tool

# 2.3 配置 npmrc（可选，三种方式任选一种）
echo "registry=http://localhost:4873" > .npmrc

# 2.4 发布
npm publish --registry http://localhost:4873

# === 验证 ===
# 从私仓安装
npm install -g @yourcompany/my-cli-tool --registry http://localhost:4873

# 测试命令
mycli --help