# Props 传递的限制：Client Component → Server Component

## 核心问题

**❌ Client Component 不能通过 props 传递数据给 Server Component**

## 为什么不能？

### 技术原因

1. **渲染时机不同**
   - Server Component 在**服务器端**渲染（构建时或请求时）
   - Client Component 在**客户端**渲染（浏览器中）
   - Server Component 渲染时，Client Component 的状态还不存在

2. **序列化限制**
   - Props 需要序列化（转换为 JSON）
   - 客户端状态（如函数、事件处理器）无法序列化
   - Server Component 无法接收客户端特有的对象

3. **架构设计**
   - Next.js 的设计理念：Server Component 负责数据获取，Client Component 负责交互
   - 数据流应该是：Server → Client，而不是 Client → Server

## 错误示例

```typescript
// ❌ 这样不行！
'use client';
export default function ClientComponent() {
  const [data, setData] = useState('客户端数据');
  
  // 错误：不能将客户端状态传递给 Server Component
  return <ServerComponent data={data} />;
}

// Server Component
export default function ServerComponent({ data }) {
  // ❌ data 会是 undefined 或序列化后的值
  return <div>{data}</div>;
}
```

## ✅ 正确的方向：Server → Client

```typescript
// ✅ 这样可以！
// Server Component
export default async function ServerComponent() {
  const data = await getData(); // 服务器端获取数据
  
  // ✅ 可以传递数据给 Client Component
  return <ClientComponent data={data} />;
}

// Client Component
'use client';
export default function ClientComponent({ data }) {
  // ✅ 可以接收服务器端数据
  return <div>{data}</div>;
}
```

## ✅ 替代方案：Client → Server

虽然不能直接通过 props 传递，但可以通过以下方式实现：

### 方案 1: Server Actions（推荐）

```typescript
// Server Action
'use server';
export async function updateData(newData: string) {
  // 服务器端处理
  await saveData(newData);
  return { success: true };
}

// Client Component
'use client';
import { updateData } from '@/app/actions';

export default function ClientComponent() {
  const handleUpdate = async () => {
    await updateData('新数据'); // ✅ 调用 Server Action
  };
  
  return <button onClick={handleUpdate}>更新</button>;
}
```

### 方案 2: URL Search Params

```typescript
// Client Component
'use client';
import { useRouter } from 'next/navigation';

export default function ClientComponent() {
  const router = useRouter();
  
  const updateFilter = () => {
    router.push('?filter=active'); // ✅ 更新 URL
  };
  
  return <button onClick={updateFilter}>筛选</button>;
}

// Server Component
export default function ServerComponent({ searchParams }) {
  const filter = searchParams.filter; // ✅ 读取 URL 参数
  return <div>筛选: {filter}</div>;
}
```

### 方案 3: API Routes

```typescript
// API Route: app/api/data/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  await saveData(data);
  return NextResponse.json({ success: true });
}

// Client Component
'use client';
export default function ClientComponent() {
  const sendData = async () => {
    await fetch('/api/data', {
      method: 'POST',
      body: JSON.stringify({ data: '新数据' })
    }); // ✅ 调用 API
  };
  
  return <button onClick={sendData}>发送</button>;
}
```

## 特殊情况：Children Pattern

虽然不能传递 props，但可以通过 children 模式传递 JSX：

```typescript
// Server Component
export default function ServerComponent({ children }) {
  return (
    <div className="server-container">
      {children} {/* ✅ 可以接收 children */}
    </div>
  );
}

// Client Component
'use client';
export default function ClientComponent() {
  return (
    <ServerComponent>
      {/* ✅ 这些内容会在客户端渲染 */}
      <div>客户端内容</div>
      <button onClick={() => alert('点击')}>按钮</button>
    </ServerComponent>
  );
}
```

**注意：**
- children 中的内容会在**客户端**渲染
- Server Component 的容器在**服务器端**渲染
- 这仍然不是真正的 props 传递，而是组合模式

## 数据流向总结

```
✅ Server Component → Client Component (通过 Props)
   - 数据在服务器端准备好
   - 可以序列化传递
   - 这是推荐的方式

❌ Client Component → Server Component (不能通过 Props)
   - Server Component 渲染时客户端状态不存在
   - 无法序列化客户端状态
   - 需要使用替代方案

✅ Client Component → Server Component (替代方案)
   - Server Actions
   - URL Search Params
   - API Routes
```

## 最佳实践

1. **默认使用 Server Component 获取数据**
   ```typescript
   export default async function Page() {
     const data = await getData();
     return <ClientComponent data={data} />;
   }
   ```

2. **需要交互时使用 Server Actions**
   ```typescript
   'use client';
   import { updateData } from '@/app/actions';
   
   export default function Component() {
     const handleClick = () => updateData('新值');
     return <button onClick={handleClick}>更新</button>;
   }
   ```

3. **需要筛选排序时使用 URL Params**
   ```typescript
   'use client';
   import { useRouter } from 'next/navigation';
   
   export default function Component() {
     const router = useRouter();
     const updateFilter = () => router.push('?filter=active');
     return <button onClick={updateFilter}>筛选</button>;
   }
   ```

## 总结

- ❌ **不能**：Client Component → Server Component（通过 Props）
- ✅ **可以**：Server Component → Client Component（通过 Props）
- ✅ **替代**：使用 Server Actions、URL Params 或 API Routes

记住：**数据流应该是单向的，从 Server 流向 Client**！
