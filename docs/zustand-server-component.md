# Zustand 与 Server Component

## 核心问题

**❌ Zustand 不能直接在 Server Component 中使用**

## 为什么不能？

### 技术原因

1. **Zustand 依赖 React Hooks**
   - Zustand 使用 `useState`、`useEffect` 等 Hooks
   - Server Component 不能使用 Hooks
   - Server Component 在服务器端渲染，没有客户端状态

2. **状态管理库的本质**
   - Zustand、Redux 等都是客户端状态管理库
   - 它们管理的是浏览器中的状态
   - 服务器端没有"状态"的概念（每次请求都是新的）

## 错误示例

```typescript
// ❌ 这样不行！
import { useStore } from '@/store';

export default async function ServerComponent() {
  const count = useStore(state => state.count); // ❌ 错误！
  // Server Component 不能使用 Hooks
  
  return <div>{count}</div>;
}
```

## ✅ 正确的使用方式

### 方案 1: Server Component 传递初始数据

```typescript
// Server Component
import { getData } from '@/lib/db';
import ClientComponent from '@/components/ClientComponent';

export default async function ServerComponent() {
  const initialData = await getData(); // 服务器端获取数据
  
  return (
    <ClientComponent initialData={initialData} /> // ✅ 传递初始数据
  );
}

// Client Component
'use client';
import { useStore } from '@/store';
import { useEffect } from 'react';

export default function ClientComponent({ initialData }) {
  const { setServerData, serverData } = useStore();
  
  useEffect(() => {
    // 初始化 Zustand store
    setServerData(initialData);
  }, [initialData]);
  
  return <div>{serverData?.message}</div>;
}
```

### 方案 2: 使用 Server Actions 更新状态

```typescript
// Server Action
'use server';
export async function updateData(newData: any) {
  // 服务器端处理
  await saveData(newData);
  return { success: true, data: newData };
}

// Client Component
'use client';
import { useStore } from '@/store';
import { updateData } from '@/app/actions';

export default function ClientComponent() {
  const { setServerData } = useStore();
  
  const handleUpdate = async () => {
    const result = await updateData({ count: 1 });
    if (result.success) {
      setServerData(result.data); // ✅ 更新 Zustand store
    }
  };
  
  return <button onClick={handleUpdate}>更新</button>;
}
```

### 方案 3: 使用 Cookies 同步状态

```typescript
// Server Component
import { cookies } from 'next/headers';

export default async function ServerComponent() {
  const cookieStore = await cookies();
  const theme = cookieStore.get('theme')?.value || 'light';
  
  return <ClientComponent initialTheme={theme} />;
}

// Client Component
'use client';
import { useStore } from '@/store';
import { useCookies } from 'react-cookie';

export default function ClientComponent({ initialTheme }) {
  const { theme, setTheme } = useStore();
  const [cookies, setCookie] = useCookies(['theme']);
  
  useEffect(() => {
    setTheme(initialTheme); // ✅ 从 Server 初始化
  }, [initialTheme]);
  
  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    setCookie('theme', newTheme); // ✅ 同步到 Cookie
  };
  
  return <button onClick={() => handleThemeChange('dark')}>切换主题</button>;
}
```

## 最佳实践：混合使用

实际项目中，通常这样配合使用：

```typescript
// 1. Server Component 获取初始数据
// app/dashboard/page.tsx
export default async function DashboardPage() {
  const initialUsers = await getUsers();
  return <DashboardApp initialUsers={initialUsers} />;
}

// 2. Client Component 使用 Zustand
// components/DashboardApp.tsx
'use client';
import { useStore } from '@/store';
import { useEffect } from 'react';

export default function DashboardApp({ initialUsers }) {
  const { setUsers, users } = useStore();
  
  useEffect(() => {
    setUsers(initialUsers); // 初始化
  }, [initialUsers]);
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

// 3. 更新时使用 Server Actions
// components/UserForm.tsx
'use client';
import { useStore } from '@/store';
import { updateUser } from '@/app/actions';

export default function UserForm() {
  const { users, setUsers } = useStore();
  
  const handleUpdate = async (id: number, data: any) => {
    const result = await updateUser(id, data);
    if (result.success) {
      // 更新 Zustand store
      setUsers(users.map(u => u.id === id ? result.data : u));
    }
  };
  
  return <button onClick={() => handleUpdate(1, { name: '新名称' })}>更新</button>;
}
```

## 注意事项

1. **Zustand store 只在客户端存在**
   - 服务器端无法访问 Zustand store
   - 每次页面刷新，store 会重置

2. **需要持久化的状态**
   - 应该存储在数据库或 Cookie 中
   - 页面加载时从服务器获取并初始化 store

3. **初始数据获取**
   - 应该在 Server Component 中获取
   - 通过 props 传递给 Client Component
   - 不要在 Client Component 中使用 `useEffect` fetch 初始数据

4. **状态同步**
   - 使用 Server Actions 更新数据后
   - 记得同步更新 Zustand store
   - 保持客户端和服务器端数据一致

## 总结

- ❌ **不能**：直接在 Server Component 中使用 Zustand
- ✅ **可以**：在 Client Component 中使用 Zustand
- ✅ **配合**：Server Component 传递初始数据，Client Component 使用 Zustand 管理状态
- ✅ **更新**：使用 Server Actions 更新数据，然后更新 Zustand store

记住：**Zustand 是客户端状态管理库，只能在 Client Component 中使用！**
