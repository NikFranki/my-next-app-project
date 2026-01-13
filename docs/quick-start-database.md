# 快速开始：连接真实数据库

## 🏆 推荐方案：Prisma + PostgreSQL

这是 Next.js 项目的最佳数据库方案。

---

## 快速安装步骤

### 1. 安装依赖

```bash
npm install prisma @prisma/client
npm install -D prisma
```

### 2. 初始化 Prisma

```bash
npx prisma init
```

### 3. 配置数据库连接

编辑 `.env` 文件，添加数据库连接字符串：

```env
# Supabase（推荐用于开发）
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres"

# 或 Vercel Postgres（推荐用于生产）
DATABASE_URL="postgres://default:[PASSWORD]@[HOST]:5432/verceldb"
```

### 4. 运行迁移

```bash
npx prisma migrate dev --name init
```

这会：
- 创建数据库表
- 生成 Prisma Client

### 5. 生成 Prisma Client（如果需要）

```bash
npx prisma generate
```

---

## 数据库托管服务选择

### 🆓 Supabase（推荐用于开发）

**优点：**
- ✅ 免费额度：500MB 数据库
- ✅ 包含认证、存储等功能
- ✅ 基于 PostgreSQL
- ✅ 有可视化界面

**步骤：**
1. 访问 [supabase.com](https://supabase.com)
2. 创建新项目
3. Settings → Database → Connection string
4. 复制连接字符串到 `.env`

### 🚀 Vercel Postgres（推荐用于生产）

**优点：**
- ✅ 与 Vercel 部署完美集成
- ✅ Serverless，自动扩展
- ✅ 免费额度：256MB

**步骤：**
1. 在 Vercel 项目中添加 Postgres
2. 自动配置 `DATABASE_URL` 环境变量

### 🌟 Neon（Serverless PostgreSQL）

**优点：**
- ✅ Serverless，按需付费
- ✅ 自动暂停（免费）
- ✅ 性能优秀

---

## 项目文件说明

### `prisma/schema.prisma`
数据库模式定义文件，定义了数据模型。

### `lib/prisma.ts`
Prisma Client 单例，防止在开发环境中创建多个实例。

### `lib/db.ts`
数据库操作函数，使用 Prisma Client 进行数据库操作。

---

## 使用 Prisma Studio（可视化数据库）

```bash
npx prisma studio
```

这会打开浏览器，显示数据库的可视化界面，可以：
- 查看数据
- 编辑数据
- 添加数据
- 删除数据

---

## 常用命令

```bash
# 创建迁移
npx prisma migrate dev --name migration_name

# 应用迁移（生产环境）
npx prisma migrate deploy

# 生成 Prisma Client
npx prisma generate

# 打开 Prisma Studio
npx prisma studio

# 重置数据库（仅开发环境）
npx prisma migrate reset
```

---

## 下一步

1. ✅ 安装依赖
2. ✅ 配置数据库连接
3. ✅ 运行迁移
4. ✅ 开始使用数据库！

现在你的 `lib/db.ts` 已经连接到真实数据库了！
