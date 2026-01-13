# Prisma + PostgreSQL 完整设置指南

## 步骤 1: 安装依赖

```bash
npm install prisma @prisma/client
npm install -D prisma
```

## 步骤 2: 初始化 Prisma

```bash
npx prisma init
```

这会创建：
- `prisma/schema.prisma` - 数据库模式文件
- `.env` - 环境变量文件（如果不存在）

## 步骤 3: 配置数据库连接

### 选项 A: 使用 Supabase（推荐用于开发）

1. 访问 [supabase.com](https://supabase.com)
2. 创建新项目
3. 获取连接字符串（Settings → Database → Connection string）

```env
# .env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres"
```

### 选项 B: 使用 Vercel Postgres（推荐用于生产）

1. 在 Vercel 项目中添加 Postgres
2. 获取连接字符串

```env
# .env
DATABASE_URL="postgres://default:[PASSWORD]@[HOST]:5432/verceldb"
```

### 选项 C: 本地 PostgreSQL

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
```

## 步骤 4: 定义数据模型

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
}
```

## 步骤 5: 运行迁移

```bash
npx prisma migrate dev --name init
```

这会：
- 创建迁移文件
- 应用到数据库
- 生成 Prisma Client

## 步骤 6: 生成 Prisma Client

```bash
npx prisma generate
```

## 步骤 7: 创建数据库客户端

更新 `lib/db.ts`：

```typescript
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
```

## 步骤 8: 更新数据库函数

```typescript
// lib/db.ts
import { prisma } from './prisma';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function getUsers(): Promise<User[]> {
  return await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

export async function getUserById(id: number): Promise<User | null> {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function createUser(data: { name: string; email: string }): Promise<User> {
  return await prisma.user.create({
    data,
  });
}

export async function updateUser(
  id: number,
  data: { name?: string; email?: string }
): Promise<User> {
  return await prisma.user.update({
    where: { id },
    data,
  });
}

export async function deleteUser(id: number): Promise<void> {
  await prisma.user.delete({
    where: { id },
  });
}
```

## 步骤 9: 使用 Prisma Studio（可视化数据库）

```bash
npx prisma studio
```

这会打开浏览器，显示数据库的可视化界面。

## 常用 Prisma 操作

### 查询

```typescript
// 获取所有用户
const users = await prisma.user.findMany();

// 获取单个用户
const user = await prisma.user.findUnique({
  where: { id: 1 },
});

// 条件查询
const activeUsers = await prisma.user.findMany({
  where: {
    email: {
      contains: '@example.com',
    },
  },
});

// 分页
const users = await prisma.user.findMany({
  skip: 0,
  take: 10,
  orderBy: { createdAt: 'desc' },
});
```

### 创建

```typescript
const user = await prisma.user.create({
  data: {
    name: '张三',
    email: 'zhangsan@example.com',
  },
});
```

### 更新

```typescript
const user = await prisma.user.update({
  where: { id: 1 },
  data: {
    name: '新名称',
  },
});
```

### 删除

```typescript
await prisma.user.delete({
  where: { id: 1 },
});
```

## 在 Server Component 中使用

```typescript
// app/dashboard/page.tsx
import { getUsers } from '@/lib/db';

export default async function DashboardPage() {
  const users = await getUsers();
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

## 在 Server Actions 中使用

```typescript
// app/actions/users.ts
'use server';
import { createUser } from '@/lib/db';

export async function createUserAction(data: { name: string; email: string }) {
  try {
    const user = await createUser(data);
    return { success: true, data: user };
  } catch (error) {
    return { success: false, error: '创建用户失败' };
  }
}
```

## 在 API Routes 中使用

```typescript
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers } from '@/lib/db';

export async function GET() {
  try {
    const users = await getUsers();
    return NextResponse.json({ users });
  } catch (error) {
    return NextResponse.json(
      { error: '获取用户失败' },
      { status: 500 }
    );
  }
}
```

## 迁移和更新

### 添加新字段

1. 更新 `schema.prisma`：
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  age       Int?     // 新增字段
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

2. 运行迁移：
```bash
npx prisma migrate dev --name add_age_field
```

3. 重新生成 Client：
```bash
npx prisma generate
```

## 生产环境注意事项

1. **连接池**：使用连接池管理数据库连接
2. **环境变量**：确保 `.env` 文件不被提交到 Git
3. **迁移**：在生产环境使用 `prisma migrate deploy`
4. **监控**：监控数据库性能和查询

## 故障排除

### 问题：Prisma Client 未生成

```bash
npx prisma generate
```

### 问题：迁移失败

```bash
npx prisma migrate reset  # 重置数据库（仅开发环境）
npx prisma migrate dev
```

### 问题：连接失败

检查 `.env` 文件中的 `DATABASE_URL` 是否正确。

## 总结

Prisma + PostgreSQL 提供了：
- ✅ 类型安全的数据库访问
- ✅ 直观的查询 API
- ✅ 完善的迁移工具
- ✅ 优秀的开发体验

这是 Next.js 项目的最佳数据库方案！
