# 本地 PostgreSQL 安装和配置指南

## 第一部分：安装 PostgreSQL

### macOS 安装方法

#### 方法 1: 使用 Homebrew（推荐）

```bash
# 1. 安装 Homebrew（如果还没有）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. 安装 PostgreSQL
brew install postgresql@16

# 3. 启动 PostgreSQL 服务
brew services start postgresql@16

# 4. 验证安装
psql --version
```

#### 方法 2: 使用 Postgres.app（图形界面，最简单）

1. 访问 [postgresapp.com](https://postgresapp.com/)
2. 下载并安装 Postgres.app
3. 打开应用，点击 "Initialize" 创建数据库
4. 数据库会自动启动

#### 方法 3: 使用 Docker

```bash
# 运行 PostgreSQL 容器
docker run --name postgres \
  -e POSTGRES_PASSWORD=mysecretpassword \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=mynextapp \
  -p 5432:5432 \
  -d postgres:16

# 验证运行
docker ps
```

---

## 第二部分：创建数据库

### 使用命令行（Homebrew 安装）

```bash
# 1. 连接到 PostgreSQL
psql postgres

# 2. 创建数据库
CREATE DATABASE mynextapp;

# 3. 创建用户（可选）
CREATE USER myuser WITH PASSWORD 'mypassword';

# 4. 授予权限
GRANT ALL PRIVILEGES ON DATABASE mynextapp TO myuser;

# 5. 退出
\q
```

### 使用 Postgres.app

1. 打开 Postgres.app
2. 点击 "New Database"
3. 输入数据库名称（如：mynextapp）
4. 数据库会自动创建

---

## 第三部分：配置项目

### 1. 安装 Prisma

```bash
npm install prisma @prisma/client
npm install -D prisma
```

### 2. 初始化 Prisma

```bash
npx prisma init
```

### 3. 配置数据库连接

编辑 `.env` 文件：

```env
# 本地 PostgreSQL 连接字符串
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mynextapp?schema=public"

# 格式说明：
# postgresql://[用户名]:[密码]@[主机]:[端口]/[数据库名]?schema=public
```

**常见配置：**

```env
# Homebrew 默认安装（用户名：当前系统用户，无密码）
DATABASE_URL="postgresql://$(whoami)@localhost:5432/mynextapp?schema=public"

# Postgres.app（默认用户：postgres，密码：空）
DATABASE_URL="postgresql://postgres@localhost:5432/mynextapp?schema=public"

# 自定义用户和密码
DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/mynextapp?schema=public"
```

### 4. 配置 Prisma Schema

编辑 `prisma/schema.prisma`：

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}
```

### 5. 运行迁移

```bash
npx prisma migrate dev --name init
```

这会：
- 创建数据库表
- 生成 Prisma Client

### 6. 生成 Prisma Client

```bash
npx prisma generate
```

---

## 第四部分：验证连接

### 测试数据库连接

```bash
# 使用 Prisma Studio（可视化界面）
npx prisma studio
```

这会打开浏览器，显示数据库的可视化界面。

### 或者使用命令行

```bash
# 连接到数据库
psql -d mynextapp

# 查看表
\dt

# 查看用户表结构
\d users

# 退出
\q
```

---

## 常用 PostgreSQL 命令

### 启动/停止服务

```bash
# Homebrew
brew services start postgresql@16    # 启动
brew services stop postgresql@16     # 停止
brew services restart postgresql@16  # 重启

# Postgres.app
# 在应用中点击开始/停止按钮
```

### 连接数据库

```bash
# 连接到默认数据库
psql postgres

# 连接到指定数据库
psql -d mynextapp

# 使用指定用户连接
psql -U myuser -d mynextapp
```

### 数据库操作

```sql
-- 列出所有数据库
\l

-- 连接到数据库
\c mynextapp

-- 列出所有表
\dt

-- 查看表结构
\d users

-- 查看所有用户
\du

-- 退出
\q
```

---

## 故障排除

### 问题 1: 连接被拒绝

**错误：** `connection refused` 或 `could not connect to server`

**解决方案：**
```bash
# 检查 PostgreSQL 是否运行
brew services list

# 启动 PostgreSQL
brew services start postgresql@16
```

### 问题 2: 认证失败

**错误：** `password authentication failed`

**解决方案：**
1. 检查 `.env` 中的用户名和密码
2. 重置密码：
```sql
ALTER USER postgres WITH PASSWORD 'newpassword';
```

### 问题 3: 数据库不存在

**错误：** `database "mynextapp" does not exist`

**解决方案：**
```sql
CREATE DATABASE mynextapp;
```

### 问题 4: 端口被占用

**错误：** `port 5432 is already in use`

**解决方案：**
```bash
# 查找占用端口的进程
lsof -i :5432

# 停止进程或使用其他端口
```

---

## 下一步

1. ✅ 安装 PostgreSQL
2. ✅ 创建数据库
3. ✅ 配置 `.env` 文件
4. ✅ 运行迁移
5. ✅ 开始使用数据库！

现在你的项目已经连接到本地 PostgreSQL 数据库了！
