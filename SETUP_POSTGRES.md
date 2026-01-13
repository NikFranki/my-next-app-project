# PostgreSQL 本地安装和配置指南

## 第一步：安装 PostgreSQL

### macOS 安装方法（3 种选择）

#### 方法 1: 使用 Homebrew（推荐，命令行）

```bash
# 1. 如果没有 Homebrew，先安装
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. 安装 PostgreSQL
brew install postgresql@16

# 3. 启动 PostgreSQL 服务
brew services start postgresql@16

# 4. 验证安装
psql --version
```

#### 方法 2: 使用 Postgres.app（最简单，图形界面）

1. 访问 https://postgresapp.com/
2. 下载并安装 Postgres.app
3. 打开应用，点击 "Initialize" 创建数据库
4. 数据库会自动启动（无需命令行）

#### 方法 3: 使用 Docker（如果已安装 Docker）

```bash
docker run --name postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=mynextapp \
  -p 5432:5432 \
  -d postgres:16
```

---

## 第二步：创建数据库

### 如果使用 Homebrew 安装：

```bash
# 1. 连接到 PostgreSQL（使用当前系统用户名，通常无密码）
psql postgres

# 2. 在 psql 中执行以下命令：
CREATE DATABASE mynextapp;

# 3. 退出 psql
\q
```

### 如果使用 Postgres.app：

1. 打开 Postgres.app
2. 点击左下角的 "+" 按钮
3. 输入数据库名称：`mynextapp`
4. 点击 "Create"

### 如果使用 Docker：

数据库已自动创建（名称为 `mynextapp`）

---

## 第三步：配置项目

### 1. 安装 Prisma（如果还没安装）

```bash
npm install prisma @prisma/client
npm install -D prisma
```

### 2. 初始化 Prisma（如果还没初始化）

```bash
npx prisma init
```

### 3. 配置数据库连接

创建或编辑 `.env` 文件（项目根目录）：

```env
# 根据你的安装方式选择对应的连接字符串：

# Homebrew 安装（默认用户名为你的系统用户名，无密码）
DATABASE_URL="postgresql://$(whoami)@localhost:5432/mynextapp?schema=public"

# 或者明确指定（替换 YOUR_USERNAME）
DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/mynextapp?schema=public"

# Postgres.app（默认用户：postgres，密码：空）
DATABASE_URL="postgresql://postgres@localhost:5432/mynextapp?schema=public"

# Docker（用户：postgres，密码：postgres）
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mynextapp?schema=public"
```

**注意：** 如果使用 Homebrew，你的用户名通常是你的 macOS 用户名。可以通过以下命令查看：

```bash
whoami
```

### 4. 运行数据库迁移

```bash
npx prisma migrate dev --name init
```

这会：
- ✅ 创建数据库表
- ✅ 生成 Prisma Client

### 5. 生成 Prisma Client

```bash
npx prisma generate
```

---

## 第四步：验证连接

### 方法 1: 使用 Prisma Studio（可视化界面）

```bash
npx prisma studio
```

这会打开浏览器（通常是 http://localhost:5555），你可以：
- 查看数据库表
- 添加、编辑、删除数据

### 方法 2: 使用命令行

```bash
# 连接到数据库
psql -d mynextapp

# 查看所有表
\dt

# 查看 users 表结构
\d users

# 查看数据
SELECT * FROM users;

# 退出
\q
```

---

## 常用命令

### 启动/停止 PostgreSQL

```bash
# Homebrew
brew services start postgresql@16    # 启动
brew services stop postgresql@16     # 停止
brew services restart postgresql@16  # 重启
brew services list                   # 查看状态

# Postgres.app
# 在应用中点击开始/停止按钮
```

### 数据库操作

```bash
# 连接到数据库
psql -d mynextapp

# 在 psql 中：
\l          # 列出所有数据库
\c mynextapp # 连接到 mynextapp 数据库
\dt         # 列出所有表
\d users    # 查看 users 表结构
\q          # 退出
```

---

## 故障排除

### 问题 1: 连接被拒绝

**错误信息：** `connection refused` 或 `could not connect to server`

**解决方案：**
```bash
# 检查 PostgreSQL 是否运行
brew services list

# 如果未运行，启动它
brew services start postgresql@16
```

### 问题 2: 认证失败

**错误信息：** `password authentication failed`

**解决方案：**
1. 检查 `.env` 中的用户名是否正确
2. 如果使用 Homebrew，通常不需要密码，确保用户名是你的系统用户名
3. 如果需要设置密码：
```sql
ALTER USER postgres WITH PASSWORD 'newpassword';
```

### 问题 3: 数据库不存在

**错误信息：** `database "mynextapp" does not exist`

**解决方案：**
```bash
psql postgres
CREATE DATABASE mynextapp;
\q
```

### 问题 4: 找不到 psql 命令

**解决方案：**
```bash
# Homebrew 安装后，可能需要添加到 PATH
echo 'export PATH="/opt/homebrew/opt/postgresql@16/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

---

## 快速检查清单

- [ ] PostgreSQL 已安装
- [ ] PostgreSQL 服务正在运行
- [ ] 数据库 `mynextapp` 已创建
- [ ] `.env` 文件已配置 `DATABASE_URL`
- [ ] Prisma 已安装
- [ ] 已运行 `npx prisma migrate dev --name init`
- [ ] 已运行 `npx prisma generate`
- [ ] 可以使用 `npx prisma studio` 打开数据库

---

## 完成！

现在你的项目已经连接到本地 PostgreSQL 数据库了！

下一步：
1. 运行 `npm run dev` 启动开发服务器
2. 访问 `/dashboard` 查看用户列表
3. 使用 `npx prisma studio` 管理数据库
