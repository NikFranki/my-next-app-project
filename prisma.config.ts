import { defineConfig, env } from 'prisma/config';

// 对于 prisma generate，可以使用占位符 URL（只需要知道数据库类型）
// 对于实际的迁移操作，需要真实的 DATABASE_URL
// 如果环境变量不存在，使用占位符
const databaseUrl = process.env.DATABASE_URL || 'postgresql://postgres@localhost:5432/mynextapp?schema=public';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // 如果 DATABASE_URL 存在，使用 env() 读取；否则使用占位符
    url: process.env.DATABASE_URL ? env('DATABASE_URL') : databaseUrl,
  },
});
