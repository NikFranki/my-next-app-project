# Server Component 与 Client Component 通信机制

## 概述

在 Next.js App Router 中，Server Component 和 Client Component 的通信有多种方式。选择合适的通信方式对于构建高效、可维护的应用至关重要。

---

## 通信方式对比表

| 方式 | 方向 | 类型安全 | 适用场景 | 复杂度 |
|------|------|---------|---------|--------|
| **Props 传递** | Server → Client | ✅ | 初始数据传递 | ⭐ |
| **Server Actions** | Client → Server | ✅ | 表单提交、简单操作 | ⭐⭐ |
| **API Routes** | Client ↔ Server | ⚠️ | RESTful API、复杂场景 | ⭐⭐⭐ |
| **Context API** | Client ↔ Client | ✅ | Client 组件间共享状态 | ⭐⭐ |
| **URL Params** | Server ↔ Client | ⚠️ | 筛选、排序、分页 | ⭐⭐ |
| **Cookies/Headers** | Server ↔ Client | ⚠️ | 认证、主题等 | ⭐⭐⭐ |

---

## 方法 1: Props 传递（单向数据流）

### 工作原理

Server Component 获取数据后，通过 props 传递给 Client Component。这是 React 的标准单向数据流。

### 代码示例

```typescript
// Server Component
import { getUsers } from "@/lib/db";
import UserListClient from "@/components/UserListClient";

export default async function DashboardPage() {
  const users = await getUsers(); // 服务器端获取数据
  
  return (
    <div>
      <UserListClient initialUsers={users} />
    </div>
  );
}

// Client Component
'use client';
import { useState } from 'react';

interface UserListClientProps {
  initialUsers: User[];
}

export default function UserListClient({ initialUsers }: UserListClientProps) {
  const [users, setUsers] = useState(initialUsers);
  
  return (
    <div>
      {users.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}
```

### ✅ 优点

- **简单直接**：符合 React 标准模式
- **类型安全**：TypeScript 完全支持
- **无需网络请求**：数据直接传递
- **SEO 友好**：数据在 HTML 中
- **性能好**：减少客户端请求

### ❌ 缺点

- **单向传递**：只能 Server → Client
- **Props Drilling**：深度嵌套时传递麻烦
- **不能实时更新**：需要刷新页面
- **数据序列化限制**：不能传递函数、Date 等复杂对象

### 💡 适用场景

- ✅ 初始页面数据加载
- ✅ 简单的数据展示
- ✅ 1-2 层组件嵌套
- ✅ 不需要实时更新的数据

### ⚠️ 深度嵌套问题

```typescript
// 问题：Props Drilling
<ServerComponent>
  <ClientComponent1 data={data}>
    <ClientComponent2 data={data}>
      <ClientComponent3 data={data}>  // 需要传递 3 层
        <ClientComponent4 data={data} />
      </ClientComponent3>
    </ClientComponent2>
  </ClientComponent1>
</ServerComponent>

// 解决方案：使用 Context API 或状态管理库
```

---

## 方法 2: Server Actions

### 工作原理

Client Component 可以直接调用标记为 `'use server'` 的函数。Next.js 会自动处理序列化和网络请求。

### 代码示例

```typescript
// Server Action: app/actions/users.ts
'use server';

import { updateUser } from "@/lib/db";

export async function updateUserAction(
  id: number, 
  data: { name: string }
) {
  try {
    await updateUser(id, data);
    return { success: true, message: '更新成功' };
  } catch (error) {
    return { success: false, error: '更新失败' };
  }
}

// Client Component
'use client';
import { updateUserAction } from '@/app/actions/users';

export default function UserForm() {
  const handleSubmit = async () => {
    const result = await updateUserAction(1, { name: '新名称' });
    if (result.success) {
      alert('更新成功');
    }
  };
  
  return <button onClick={handleSubmit}>更新</button>;
}
```

### ✅ 优点

- **类型安全**：TypeScript 自动推断类型
- **代码简洁**：无需手动处理 fetch
- **支持表单**：可以直接在 form action 中使用
- **自动处理**：错误和加载状态自动处理
- **渐进式增强**：即使 JS 禁用也能工作

### ❌ 缺点

- **只能内部调用**：不能被外部应用调用
- **不适合复杂 API**：不适合复杂的 RESTful API
- **序列化限制**：只能传递可序列化的数据
- **深度嵌套调用链**：复杂场景下调用链较长

### 💡 适用场景

- ✅ 表单提交和数据修改
- ✅ 简单的 CRUD 操作
- ✅ 需要类型安全的场景
- ✅ 不需要外部调用的操作

---

## 方法 3: API Routes

### 工作原理

创建标准的 RESTful API 端点，Client Component 通过 fetch 调用。

### 代码示例

```typescript
// API Route: app/api/users/route.ts
import { getUsers } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await getUsers();
    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "获取失败" },
      { status: 500 }
    );
  }
}

// Client Component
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
      {users.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}
```

### ✅ 优点

- **标准 RESTful API**：符合 HTTP 标准
- **外部可调用**：可以被外部应用调用
- **支持所有 HTTP 方法**：GET、POST、PUT、DELETE 等
- **适合复杂场景**：支持中间件、缓存策略
- **支持 WebSocket、SSE**：实时通信

### ❌ 缺点

- **额外网络请求**：需要 HTTP 请求
- **代码量多**：需要处理错误、加载状态
- **类型安全需手动**：需要手动定义类型
- **需要序列化**：需要手动处理 JSON

### 💡 适用场景

- ✅ 需要外部调用的 API
- ✅ 复杂的 RESTful API
- ✅ 需要缓存和重新验证
- ✅ 第三方集成

---

## 方法 4: Context API

### 工作原理

Context API 用于在 Client Component 树中共享状态，避免 props drilling。

### 代码示例

```typescript
// 创建 Context
'use client';
import { createContext, useContext, useState } from 'react';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

// 使用
'use client';
import { useApp } from '@/contexts/AppContext';

export default function Component() {
  const { user, setUser } = useApp();
  return <div>{user?.name}</div>;
}
```

### ✅ 优点

- **解决 Props Drilling**：避免深度传递
- **共享状态**：多个组件共享状态
- **React 原生**：无需额外库
- **适合全局状态**：主题、用户信息等

### ❌ 缺点

- **只能 Client Component**：不能用于 Server Component
- **可能导致重渲染**：状态变化时所有消费者重新渲染
- **复杂状态管理不足**：不如专业状态管理库

### 💡 适用场景

- ✅ Client Component 之间共享状态
- ✅ 主题、用户信息等全局状态
- ✅ 避免深度 props drilling
- ✅ 简单的状态管理需求

### ⚠️ 注意事项

Context API **不能直接连接 Server Component**。如果需要从 Server Component 传递数据到 Context：

```typescript
// Server Component 传递初始数据
export default async function Page() {
  const user = await getUser();
  return <AppProvider initialUser={user}>...</AppProvider>;
}

// Provider 接收初始数据
export function AppProvider({ initialUser, children }) {
  const [user, setUser] = useState(initialUser);
  // ...
}
```

---

## 方法 5: URL Search Params

### 工作原理

通过 URL 查询参数传递状态。Server Component 可以通过 `searchParams` 读取，Client Component 可以通过 `useSearchParams` 读取和更新。

### 代码示例

```typescript
// Server Component
export default async function Page({ 
  searchParams 
}: { 
  searchParams: { filter?: string } 
}) {
  const filter = searchParams.filter || 'all';
  const users = await getUsers(filter);
  
  return <UserList users={users} />;
}

// Client Component
'use client';
import { useSearchParams, useRouter } from 'next/navigation';

export default function FilterComponent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const filter = searchParams.get('filter') || 'all';

  const handleFilterChange = (newFilter: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('filter', newFilter);
    router.push(`?${params.toString()}`);
  };

  return (
    <select value={filter} onChange={(e) => handleFilterChange(e.target.value)}>
      <option value="all">全部</option>
      <option value="active">活跃</option>
    </select>
  );
}
```

### ✅ 优点

- **浏览器支持**：前进后退、书签
- **可分享**：可以分享带状态的 URL
- **Server/Client 都可访问**：双向访问
- **SEO 友好**：搜索引擎可以索引
- **适合筛选排序**：筛选、排序、分页

### ❌ 缺点

- **URL 长度限制**：不能传递大量数据
- **不适合敏感数据**：URL 可见
- **只能字符串**：需要手动序列化
- **需要手动处理**：需要手动解析和更新

### 💡 适用场景

- ✅ 筛选和排序
- ✅ 分页
- ✅ 搜索查询
- ✅ 需要分享的状态

---

## 方法 6: Cookies & Headers（补充）

### 工作原理

通过 HTTP Cookies 和 Headers 传递状态，主要用于认证、主题等。

### 代码示例

```typescript
// Server Component - 读取 Cookie
import { cookies } from 'next/headers';

export default async function Page() {
  const cookieStore = await cookies();
  const theme = cookieStore.get('theme')?.value || 'light';
  
  return <div>主题: {theme}</div>;
}

// Server Action - 设置 Cookie
'use server';
import { cookies } from 'next/headers';

export async function setTheme(theme: string) {
  const cookieStore = await cookies();
  cookieStore.set('theme', theme);
}
```

### ✅ 优点

- **自动发送**：每次请求自动发送
- **服务器可访问**：Server Component 可直接读取
- **适合认证**：适合存储认证信息

### ❌ 缺点

- **大小限制**：Cookie 有大小限制
- **每次请求都发送**：增加请求大小
- **安全性**：需要防止 XSS 攻击

---

## 深度嵌套场景的最佳实践

### 场景：多层嵌套的组件树

```
ServerComponent (获取数据)
  └─ ClientComponent1 (需要交互)
      └─ ClientComponent2 (需要共享状态)
          └─ ClientComponent3 (需要更新数据)
              └─ ClientComponent4 (需要显示数据)
```

### 推荐方案组合

1. **初始数据传递**：Server Component → Client Component（Props）
2. **共享状态**：Client Component 之间（Context API）
3. **数据更新**：Client Component → Server（Server Actions）
4. **筛选排序**：URL Search Params

### 示例架构

```typescript
// 1. Server Component 传递初始数据
export default async function Page() {
  const initialData = await getData();
  return <AppProvider initialData={initialData} />;
}

// 2. Context Provider 管理状态
'use client';
export function AppProvider({ initialData, children }) {
  const [data, setData] = useState(initialData);
  const [filter, setFilter] = useState('all');
  
  return (
    <AppContext.Provider value={{ data, setData, filter, setFilter }}>
      {children}
    </AppContext.Provider>
  );
}

// 3. 深层组件使用 Context
function DeepComponent() {
  const { data, filter } = useApp();
  const filteredData = data.filter(/* ... */);
  return <div>{/* 渲染 */}</div>;
}

// 4. 更新数据使用 Server Action
function UpdateButton() {
  const { setData } = useApp();
  
  const handleUpdate = async () => {
    const result = await updateDataAction();
    if (result.success) {
      setData(result.data);
    }
  };
  
  return <button onClick={handleUpdate}>更新</button>;
}
```

---

## 选择指南

### 数据流向 Server → Client

| 场景 | 推荐方式 |
|------|---------|
| 初始页面数据 | Props 传递 |
| 需要 SEO | Props 传递 |
| 简单数据 | Props 传递 |
| 复杂数据 | Props + Context |

### 数据流向 Client → Server

| 场景 | 推荐方式 |
|------|---------|
| 表单提交 | Server Actions |
| 简单操作 | Server Actions |
| 复杂 API | API Routes |
| 外部调用 | API Routes |

### Client Component 之间

| 场景 | 推荐方式 |
|------|---------|
| 简单共享 | Context API |
| 复杂状态 | Zustand/Redux |
| 筛选排序 | URL Params |

---

## 总结

1. **默认使用 Props**：简单直接，性能好
2. **需要交互时**：使用 Server Actions（简单）或 API Routes（复杂）
3. **避免 Props Drilling**：使用 Context API
4. **需要分享状态**：使用 URL Params
5. **组合使用**：根据场景组合多种方式

记住：**没有银弹**，根据具体场景选择最合适的方式！
