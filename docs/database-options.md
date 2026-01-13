# Next.js 数据库和 ORM 选择指南

## 数据库选择

### 1. PostgreSQL（最推荐）⭐

**优点：**
- ✅ 功能强大，支持复杂查询
- ✅ JSON 支持（适合 NoSQL 场景）
- ✅ 事务支持完善
- ✅ 社区活跃，生态丰富
- ✅ 适合大多数应用场景

**托管服务：**
- Vercel Postgres（与 Next.js 集成最好）
- Supabase（免费额度大）
- Neon（Serverless PostgreSQL）
- Railway
- Render

### 2. MySQL

**优点：**
- ✅ 成熟稳定
- ✅ 性能优秀
- ✅ 广泛使用

**托管服务：**
- PlanetScale（Serverless MySQL，推荐）
- AWS RDS
- DigitalOcean

### 3. MongoDB

**优点：**
- ✅ 文档数据库，灵活
- ✅ 适合非结构化数据
- ✅ 开发速度快

**托管服务：**
- MongoDB Atlas（免费额度）
- Railway

### 4. SQLite（开发/小项目）

**优点：**
- ✅ 无需服务器
- ✅ 适合开发和小项目
- ✅ 零配置

**缺点：**
- ❌ 不适合生产环境（除非特殊场景）

---

## ORM 工具选择

### 1. Prisma（最推荐）⭐

**优点：**
- ✅ 类型安全（TypeScript 完美支持）
- ✅ 迁移工具完善
- ✅ 直观的查询 API
- ✅ 官方文档丰富
- ✅ Next.js 官方推荐
- ✅ Prisma Studio（可视化数据库）

**缺点：**
- ❌ 学习曲线（但很平缓）
- ❌ Bundle 大小稍大

**适用场景：**
- 大多数 Next.js 项目
- 需要类型安全
- 团队协作项目

### 2. Drizzle ORM（新兴，性能好）

**优点：**
- ✅ 性能优秀
- ✅ 轻量级
- ✅ SQL-like 查询语法
- ✅ 类型安全

**缺点：**
- ❌ 相对较新，生态不如 Prisma
- ❌ 文档相对较少

**适用场景：**
- 性能敏感的应用
- 喜欢 SQL 语法的开发者

### 3. TypeORM

**优点：**
- ✅ 功能强大
- ✅ 支持多种数据库
- ✅ 装饰器语法

**缺点：**
- ❌ 配置复杂
- ❌ TypeScript 支持不如 Prisma
- ❌ 在 Next.js 中使用较复杂

### 4. Mongoose（仅 MongoDB）

**优点：**
- ✅ MongoDB 官方推荐
- ✅ 功能丰富
- ✅ 文档完善

**缺点：**
- ❌ 仅支持 MongoDB
- ❌ 类型安全不如 Prisma

---

## 推荐方案

### 🏆 最佳方案：Prisma + PostgreSQL

**为什么选择这个组合：**

1. **Prisma**
   - Next.js 官方推荐
   - 类型安全，开发体验好
   - 迁移工具完善
   - 社区活跃

2. **PostgreSQL**
   - 功能强大，适合大多数场景
   - 与 Prisma 集成最好
   - 托管服务选择多

3. **托管服务推荐**
   - **开发/小项目**：Supabase（免费额度大）
   - **生产环境**：Vercel Postgres（与 Vercel 部署集成最好）
   - **Serverless**：Neon（性能好）

---

## 方案对比表

| 方案 | 类型安全 | 性能 | 易用性 | 生态 | 推荐度 |
|------|---------|------|--------|------|--------|
| **Prisma + PostgreSQL** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Drizzle + PostgreSQL** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Prisma + MySQL** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Mongoose + MongoDB** | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |

---

## 快速开始：Prisma + PostgreSQL

### 1. 安装依赖

```bash
npm install prisma @prisma/client
npm install -D prisma
```

### 2. 初始化 Prisma

```bash
npx prisma init
```

这会创建：
- `prisma/schema.prisma` - 数据库模式文件
- `.env` - 环境变量文件

### 3. 配置数据库连接

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
```

### 4. 定义数据模型

```prisma
// prisma/schema.prisma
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
}
```

### 5. 运行迁移

```bash
npx prisma migrate dev --name init
```

### 6. 生成 Prisma Client

```bash
npx prisma generate
```

### 7. 在代码中使用

```typescript
// lib/db.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
```

---

## 其他方案快速开始

### Drizzle + PostgreSQL

```bash
npm install drizzle-orm postgres
npm install -D drizzle-kit @types/pg
```

### Mongoose + MongoDB

```bash
npm install mongoose
```

---

## 托管服务推荐

### 1. Supabase（推荐用于开发）

**优点：**
- ✅ 免费额度大（500MB 数据库）
- ✅ 包含认证、存储等功能
- ✅ 基于 PostgreSQL
- ✅ 有可视化界面

**连接字符串：**
```
postgresql://postgres:[password]@db.[project].supabase.co:5432/postgres
```

### 2. Vercel Postgres（推荐用于生产）

**优点：**
- ✅ 与 Vercel 部署完美集成
- ✅ Serverless，自动扩展
- ✅ 基于 PostgreSQL
- ✅ 免费额度：256MB

**连接字符串：**
```
postgres://default:[password]@[host]:5432/verceldb
```

### 3. Neon（Serverless PostgreSQL）

**优点：**
- ✅ Serverless，按需付费
- ✅ 自动暂停（免费）
- ✅ 性能优秀

### 4. PlanetScale（MySQL）

**优点：**
- ✅ Serverless MySQL
- ✅ 免费额度：5GB
- ✅ 分支功能（类似 Git）

---

## 总结

**推荐方案：Prisma + PostgreSQL + Supabase/Vercel Postgres**

1. **开发阶段**：Supabase（免费额度大）
2. **生产环境**：Vercel Postgres（与部署集成好）
3. **ORM**：Prisma（类型安全，易用）
4. **数据库**：PostgreSQL（功能强大）

这个组合提供了：
- ✅ 类型安全
- ✅ 开发体验好
- ✅ 生产就绪
- ✅ 社区支持好
