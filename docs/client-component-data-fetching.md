# Client Component 获取服务器数据的方法

## 概述

Client Component 不能直接访问数据库，需要通过以下方式获取服务器数据：

1. **API Route Handlers** (`app/api/.../route.ts`)
2. **Server Actions** (`'use server'`)
3. **第三方 API** (通过 fetch)

---

## 方法一：API Route Handlers（推荐用于 RESTful API）

### 创建 API Route

```typescript
// app/api/users/route.ts
import { getUsers } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await getUsers();
    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "获取用户列表失败" },
      { status: 500 }
    );
  }
}
```

### Client Component 中使用

```typescript
'use client';

import { useState, useEffect } from 'react';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data.users);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  if (loading) return <div>加载中...</div>;

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### 优点
- ✅ 标准的 RESTful API
- ✅ 可以被外部应用调用
- ✅ 支持 GET、POST、PUT、DELETE 等 HTTP 方法
- ✅ 适合复杂的 API 场景

### 缺点
- ❌ 需要额外的网络请求
- ❌ 代码量稍多

---

## 方法二：Server Actions（推荐用于表单提交和简单数据获取）

### 创建 Server Action

```typescript
// app/actions/users.ts
'use server';

import { getUsers } from "@/lib/db";

export async function fetchUsers() {
  try {
    const users = await getUsers();
    return { success: true, data: users };
  } catch (error) {
    return { success: false, error: "获取用户列表失败" };
  }
}
```

### Client Component 中使用

```typescript
'use client';

import { useState, useEffect } from 'react';
import { fetchUsers } from '@/app/actions/users';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      const result = await fetchUsers();
      if (result.success) {
        setUsers(result.data);
      }
      setLoading(false);
    }
    loadUsers();
  }, []);

  if (loading) return <div>加载中...</div>;

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### 优点
- ✅ 类型安全（TypeScript）
- ✅ 更简洁的代码
- ✅ 自动处理序列化
- ✅ 适合表单提交和简单数据获取

### 缺点
- ❌ 只能被 Next.js 应用内部调用
- ❌ 不适合复杂的 RESTful API

---

## 方法三：SWR 或 React Query（用于数据缓存和重新验证）

### 使用 SWR

```bash
npm install swr
```

```typescript
'use client';

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function UserList() {
  const { data, error, isLoading } = useSWR('/api/users', fetcher);

  if (isLoading) return <div>加载中...</div>;
  if (error) return <div>错误</div>;

  return (
    <div>
      {data?.users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### 优点
- ✅ 自动缓存和重新验证
- ✅ 减少重复请求
- ✅ 更好的用户体验

---

## 对比总结

| 特性 | API Route Handler | Server Action | SWR/React Query |
|------|------------------|---------------|-----------------|
| **使用场景** | RESTful API | 表单提交、简单数据获取 | 需要缓存的数据 |
| **类型安全** | 需要手动定义 | ✅ 自动类型推断 | 需要手动定义 |
| **外部调用** | ✅ 可以 | ❌ 不可以 | ✅ 可以 |
| **代码简洁度** | 中等 | ✅ 最简洁 | 中等 |
| **缓存支持** | 需要手动实现 | 需要手动实现 | ✅ 自动支持 |

---

## 最佳实践

1. **默认使用 Server Component**：如果不需要交互性，优先使用 Server Component
2. **需要交互时**：
   - 简单数据获取 → 使用 Server Action
   - RESTful API → 使用 API Route Handler
   - 需要缓存和重新验证 → 使用 SWR 或 React Query
3. **组合使用**：可以在 Server Component 中传递初始数据给 Client Component

### 组合使用示例

```typescript
// Server Component 传递初始数据
// app/dashboard/page.tsx
import { getUsers } from "@/lib/db";
import UserListClient from "@/components/UserListClient";

export default async function DashboardPage() {
  const initialUsers = await getUsers(); // 服务器端获取
  
  return (
    <div>
      <UserListClient initialUsers={initialUsers} />
    </div>
  );
}
```

```typescript
// Client Component 接收初始数据，支持刷新
// components/UserListClient.tsx
'use client';

import { useState } from 'react';
import { fetchUsers } from '@/app/actions/users';

export default function UserListClient({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  
  const refresh = async () => {
    const result = await fetchUsers();
    if (result.success) {
      setUsers(result.data);
    }
  };
  
  return (
    <div>
      <button onClick={refresh}>刷新</button>
      {users.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}
```
