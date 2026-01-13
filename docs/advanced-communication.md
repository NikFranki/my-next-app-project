# 高级通信方式

## 概述

除了基础的通信方式，Next.js 还提供了许多高级通信机制，用于处理更复杂的场景。

---

## 方法 7: useOptimistic Hook（乐观更新）

### 工作原理

`useOptimistic` 允许在服务器操作完成之前立即更新 UI，提供更好的用户体验。如果操作失败，会自动回滚。

### 代码示例

```typescript
'use client';
import { useOptimistic, useTransition } from 'react';
import { updateUser } from '@/app/actions';

export default function Component() {
  const [users, setUsers] = useState([...]);
  
  const [optimisticUsers, updateOptimistic] = useOptimistic(
    users,
    (state, newUser) => {
      // 立即更新 UI
      return state.map(u => u.id === newUser.id ? newUser : u);
    }
  );
  
  const [isPending, startTransition] = useTransition();
  
  const handleUpdate = async (id, newName) => {
    // 1. 立即更新 UI（乐观）
    updateOptimistic({ id, name: newName });
    
    // 2. 后台同步到服务器
    startTransition(async () => {
      await updateUser(id, { name: newName });
      setUsers(prev => [...]);
    });
  };
}
```

### ✅ 优点
- 立即响应用户操作
- 自动回滚机制
- 减少加载状态

### ❌ 缺点
- 需要处理回滚逻辑
- 可能导致数据不一致

### 💡 适用场景
- 点赞、收藏等快速操作
- 评论、消息发送
- 需要即时反馈的 UI 更新

---

## 方法 8: Streaming & Suspense（流式渲染）

### 工作原理

Suspense 允许组件在等待数据时显示加载状态，Streaming 可以逐步渲染页面，而不是等待所有数据加载完成。

### 代码示例

```typescript
// Server Component
export default async function Page() {
  return (
    <div>
      <Suspense fallback={<Loading />}>
        <SlowComponent /> {/* 慢速加载 */}
      </Suspense>
      <FastComponent /> {/* 立即显示 */}
    </div>
  );
}

// 或者使用 loading.tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <div>加载中...</div>;
}
```

### ✅ 优点
- 渐进式渲染
- 不需要等待所有数据
- 自动代码分割
- 支持并行数据获取

### ❌ 缺点
- 需要合理设计 Suspense 边界
- 可能导致布局闪烁

### 💡 适用场景
- 多个独立数据源并行加载
- 慢速 API 调用
- 需要快速显示首屏内容

---

## 方法 9: WebSocket / Server-Sent Events（实时通信）

### 工作原理

WebSocket 提供全双工通信，Server-Sent Events (SSE) 提供服务器到客户端的单向推送。

### 代码示例

```typescript
// Client Component
'use client';
import { useEffect, useState, useRef } from 'react';

export default function Component() {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef<WebSocket | null>(null);
  
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:3001');
    wsRef.current = ws;
    
    ws.onmessage = (event) => {
      setMessages(prev => [...prev, event.data]);
    };
    
    return () => ws.close();
  }, []);
  
  const sendMessage = (msg: string) => {
    wsRef.current?.send(msg);
  };
  
  return <div>{/* UI */}</div>;
}

// Server-Sent Events (SSE)
// app/api/events/route.ts
export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      setInterval(() => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ time: Date.now() })}\n\n`)
        );
      }, 1000);
    }
  });
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
    },
  });
}
```

### ✅ 优点
- 实时双向通信
- 低延迟
- 服务器主动推送
- 减少轮询开销

### ❌ 缺点
- 需要 WebSocket 服务器
- 连接管理复杂
- 需要处理重连逻辑

### 💡 适用场景
- 实时聊天应用
- 在线协作工具
- 实时数据监控
- 游戏应用

---

## 方法 10: 状态管理库（Zustand / Redux）

### 工作原理

使用 Zustand、Redux 等状态管理库管理全局状态，实现跨组件的状态共享和更新。

### 代码示例（Zustand）

```typescript
// store.ts
import { create } from 'zustand';

interface Store {
  count: number;
  user: User | null;
  increment: () => void;
  setUser: (user: User) => void;
}

export const useStore = create<Store>((set) => ({
  count: 0,
  user: null,
  increment: () => set((state) => ({ 
    count: state.count + 1 
  })),
  setUser: (user) => set({ user }),
}));

// Component.tsx
'use client';
import { useStore } from '@/store';

export default function Component() {
  const { count, increment, user } = useStore();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <p>User: {user?.name}</p>
    </div>
  );
}
```

### ✅ 优点
- 集中式状态管理
- 跨组件共享状态
- 时间旅行调试（Redux DevTools）
- 可预测的状态更新

### ❌ 缺点
- 增加项目复杂度
- 学习曲线（特别是 Redux）
- 可能过度使用

### 💡 适用场景
- 大型应用的全局状态
- 复杂的业务逻辑
- 需要状态持久化
- 多个页面共享状态

---

## 方法 11: Middleware（请求拦截）

### 工作原理

Middleware 在请求到达页面之前运行，可以修改请求、重定向、添加 headers 等。

### 代码示例

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. 认证检查
  const token = request.cookies.get('token');
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // 2. 添加自定义 header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-custom-header', 'custom-value');
  
  // 3. 国际化重定向
  const locale = request.nextUrl.pathname.split('/')[1];
  if (!['en', 'zh'].includes(locale)) {
    return NextResponse.redirect(new URL('/zh' + request.nextUrl.pathname, request.url));
  }
  
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

// 配置匹配规则
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

### ✅ 优点
- 在请求到达页面前处理
- 可以修改请求和响应
- 适合认证和授权
- 支持重定向和重写
- 性能好（边缘函数）

### ❌ 缺点
- 只在 Edge Runtime 运行
- 不能访问 Node.js API
- 调试相对困难

### 💡 适用场景
- 认证和授权检查
- 国际化路由
- A/B 测试
- 请求日志和监控
- 添加安全 headers

---

## 高级方式对比表

| 方式 | 复杂度 | 适用场景 | Next.js 版本 |
|------|--------|---------|-------------|
| **useOptimistic** | ⭐⭐ | 乐观更新 | 15+ |
| **Streaming** | ⭐⭐ | 流式渲染 | 13+ |
| **WebSocket/SSE** | ⭐⭐⭐⭐ | 实时通信 | 所有 |
| **状态管理库** | ⭐⭐⭐ | 全局状态 | 所有 |
| **Middleware** | ⭐⭐⭐ | 请求拦截 | 12+ |

---

## 选择指南

### 需要乐观更新？
→ 使用 **useOptimistic**

### 需要实时通信？
→ 使用 **WebSocket** 或 **SSE**

### 需要全局状态管理？
→ 使用 **Zustand**（简单）或 **Redux**（复杂）

### 需要请求拦截？
→ 使用 **Middleware**

### 需要渐进式加载？
→ 使用 **Streaming & Suspense**

---

## 总结

高级通信方式提供了更强大的功能，但也增加了复杂度。选择时应该：

1. **优先使用基础方式**：能满足需求就不要过度设计
2. **根据场景选择**：实时通信用 WebSocket，全局状态用状态管理库
3. **考虑性能**：Streaming 和 useOptimistic 可以提升用户体验
4. **保持简单**：不要为了使用新技术而使用新技术

记住：**简单有效 > 复杂炫技**！
