# API Routes（API 路由）详解

## 什么是 API Routes？

**API Routes** 是 Next.js 提供的创建 API 端点的功能。通过创建 `route.ts` 文件，你可以创建 RESTful API 端点，就像传统的后端 API 一样。

## 文件位置和命名

### 文件结构

```
app/
  api/
    users/
      route.ts          ← API 路由文件
    posts/
      route.ts          ← 另一个 API 路由
    [id]/
      route.ts          ← 动态路由
```

### 命名规则

- **文件名必须是 `route.ts`**（或 `route.js`）
- 放在 `app/api/` 目录下
- URL 路径 = 文件路径

### URL 映射

| 文件路径 | URL 路径 |
|---------|---------|
| `app/api/users/route.ts` | `/api/users` |
| `app/api/posts/route.ts` | `/api/posts` |
| `app/api/users/[id]/route.ts` | `/api/users/123` |

## 基本用法

### 创建 GET 端点

```typescript
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers } from '@/lib/db';

export async function GET() {
  try {
    const users = await getUsers();
    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: '获取用户失败' },
      { status: 500 }
    );
  }
}
```

### 创建 POST 端点

```typescript
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { createUser } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email } = body;
    
    const user = await createUser({ name, email });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: '创建用户失败' },
      { status: 500 }
    );
  }
}
```

### 支持所有 HTTP 方法

```typescript
// app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'GET 请求' });
}

export async function POST(request: Request) {
  return NextResponse.json({ message: 'POST 请求' });
}

export async function PUT(request: Request) {
  return NextResponse.json({ message: 'PUT 请求' });
}

export async function DELETE() {
  return NextResponse.json({ message: 'DELETE 请求' });
}

export async function PATCH(request: Request) {
  return NextResponse.json({ message: 'PATCH 请求' });
}
```

## 动态路由

### 路径参数

```typescript
// app/api/users/[id]/route.ts
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  return NextResponse.json({ userId: id });
}
```

### 多个参数

```typescript
// app/api/users/[userId]/posts/[postId]/route.ts
export async function GET(
  request: Request,
  { params }: { params: { userId: string; postId: string } }
) {
  const { userId, postId } = params;
  return NextResponse.json({ userId, postId });
}
```

## 请求处理

### 读取请求体

```typescript
export async function POST(request: Request) {
  // JSON 数据
  const json = await request.json();
  
  // FormData
  const formData = await request.formData();
  const name = formData.get('name');
  
  // 查询参数
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page');
  
  return NextResponse.json({ json, name, page });
}
```

### 读取 Headers

```typescript
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const contentType = request.headers.get('content-type');
  
  return NextResponse.json({ authHeader, contentType });
}
```

### 设置响应 Headers

```typescript
export async function GET() {
  return NextResponse.json(
    { data: 'some data' },
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
    }
  );
}
```

## 实际示例

### 完整的 CRUD API

```typescript
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers, createUser } from '@/lib/db';

// GET /api/users - 获取所有用户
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

// POST /api/users - 创建用户
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await createUser(body);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: '创建用户失败' },
      { status: 500 }
    );
  }
}
```

```typescript
// app/api/users/[id]/route.ts
import { NextResponse } from 'next/server';
import { getUserById, updateUser, deleteUser } from '@/lib/db';

// GET /api/users/[id] - 获取单个用户
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserById(params.id);
    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 404 }
      );
    }
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: '获取用户失败' },
      { status: 500 }
    );
  }
}

// PUT /api/users/[id] - 更新用户
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const user = await updateUser(params.id, body);
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: '更新用户失败' },
      { status: 500 }
    );
  }
}

// DELETE /api/users/[id] - 删除用户
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteUser(params.id);
    return NextResponse.json({ message: '删除成功' });
  } catch (error) {
    return NextResponse.json(
      { error: '删除用户失败' },
      { status: 500 }
    );
  }
}
```

## 在 Client Component 中使用

```typescript
'use client';
import { useState, useEffect } from 'react';

export default function UserList() {
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data.users);
    }
    fetchUsers();
  }, []);
  
  const createUser = async () => {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '新用户', email: 'new@example.com' }),
    });
    const data = await response.json();
    setUsers(prev => [...prev, data.user]);
  };
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button onClick={createUser}>创建用户</button>
    </div>
  );
}
```

## API Routes vs Server Actions

| 特性 | API Routes | Server Actions |
|------|-----------|---------------|
| **文件位置** | `app/api/.../route.ts` | `app/actions/...` |
| **调用方式** | `fetch('/api/users')` | `import { action } from '@/actions'` |
| **类型安全** | 需要手动定义 | ✅ 自动类型推断 |
| **外部调用** | ✅ 可以 | ❌ 不可以 |
| **HTTP 方法** | ✅ 支持所有 | ❌ 只支持 POST |
| **适合场景** | RESTful API | 表单提交、简单操作 |

## 最佳实践

1. **错误处理**
   ```typescript
   export async function GET() {
     try {
       const data = await getData();
       return NextResponse.json({ data });
     } catch (error) {
       return NextResponse.json(
         { error: '操作失败' },
         { status: 500 }
       );
     }
   }
   ```

2. **请求验证**
   ```typescript
   export async function POST(request: Request) {
     const body = await request.json();
     
     if (!body.name || !body.email) {
       return NextResponse.json(
         { error: '缺少必要字段' },
         { status: 400 }
       );
     }
     
     // 处理请求...
   }
   ```

3. **认证和授权**
   ```typescript
   export async function GET(request: Request) {
     const token = request.headers.get('authorization');
     
     if (!token) {
       return NextResponse.json(
         { error: '未授权' },
         { status: 401 }
       );
     }
     
     // 验证 token...
   }
   ```

4. **CORS 配置**（如果需要）
   ```typescript
   export async function GET() {
     return NextResponse.json(
       { data: 'some data' },
       {
         headers: {
           'Access-Control-Allow-Origin': '*',
           'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
         },
       }
     );
   }
   ```

## 总结

- **API Routes** = 创建 RESTful API 端点
- **文件命名** = `route.ts`（必须）
- **文件位置** = `app/api/.../route.ts`
- **URL 映射** = 文件路径 = URL 路径
- **支持方法** = GET, POST, PUT, DELETE, PATCH 等
- **适合场景** = RESTful API、外部调用、复杂 API

API Routes 让你可以在 Next.js 应用中创建完整的后端 API！
