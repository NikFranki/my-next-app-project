# Server Component vs Client Component 对比

## 区分方法

### 1. Server Component（服务器组件）- **默认**

**特征：**
- ✅ **没有** `'use client'` 指令
- ✅ 可以是 `async` 函数
- ✅ 可以直接访问数据库、文件系统等服务器资源
- ✅ 不会被打包到客户端 bundle
- ✅ 不能使用浏览器 API（如 `window`, `document`, `localStorage`）
- ✅ 不能使用 React Hooks（`useState`, `useEffect` 等）
- ✅ 不能使用事件处理器（`onClick`, `onChange` 等）

**示例：**
```typescript
// app/dashboard/page.tsx - Server Component
import { getUsers } from "@/lib/db";

export default async function DashboardPage() {
  const users = await getUsers(); // 直接获取数据
  
  return (
    <div>
      {users.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}
```

### 2. Client Component（客户端组件）

**特征：**
- ✅ **必须有** `'use client'` 指令（文件顶部第一行）
- ❌ 不能是 `async` 函数
- ❌ 不能直接访问数据库
- ✅ 会打包到客户端 bundle
- ✅ 可以使用浏览器 API
- ✅ 可以使用 React Hooks
- ✅ 可以使用事件处理器

**示例：**
```typescript
// components/UserButton.tsx - Client Component
'use client';

import { useState } from 'react';

export default function UserButton() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      点击次数: {count}
    </button>
  );
}
```

## 快速判断方法

| 特征 | Server Component | Client Component |
|------|-----------------|------------------|
| 文件顶部是否有 `'use client'` | ❌ 没有 | ✅ 有 |
| 可以是 `async` 函数 | ✅ 可以 | ❌ 不可以 |
| 可以使用 Hooks | ❌ 不可以 | ✅ 可以 |
| 可以使用事件处理器 | ❌ 不可以 | ✅ 可以 |
| 可以直接访问数据库 | ✅ 可以 | ❌ 不可以 |
| 可以使用浏览器 API | ❌ 不可以 | ✅ 可以 |

## 使用建议

- **默认使用 Server Component**：除非你需要交互性（Hooks、事件处理器）
- **只在需要时使用 Client Component**：减少客户端 bundle 大小
- **混合使用**：Server Component 可以导入 Client Component
