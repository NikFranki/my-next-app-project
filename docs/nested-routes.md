# Next.js 嵌套路由（Nested Routes）

## 概述

Next.js App Router 通过文件夹结构和 `layout.tsx` 文件实现嵌套路由，类似于 React Router 的 `<Outlet />` 或 `<Routes>` 嵌套。

---

## 文件结构

```
app/
  dashboard/
    layout.tsx          ← 共享布局（类似于 React Router 的父路由）
    page.tsx            ← /dashboard
    loading.tsx         ← 加载状态
    client-example/
      page.tsx          ← /dashboard/client-example
    settings/
      page.tsx          ← /dashboard/settings
```

---

## 工作原理

### 1. 创建共享布局 - `layout.tsx`

`layout.tsx` 文件会包裹该路由段及其所有子路由：

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,  // 子路由内容会渲染在这里
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav>Dashboard 导航</nav>
      <main>{children}</main>  {/* 类似于 React Router 的 <Outlet /> */}
    </div>
  );
}
```

### 2. 子路由页面 - `page.tsx`

子路由的 `page.tsx` 会自动嵌套在父级 `layout.tsx` 中：

```typescript
// app/dashboard/page.tsx
export default function DashboardPage() {
  return <div>用户列表</div>;
}

// app/dashboard/client-example/page.tsx
export default function ClientExamplePage() {
  return <div>Client 示例</div>;
}
```

---

## 与 React Router 对比

### React Router

```tsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardPage />} />
    <Route path="client-example" element={<ClientExamplePage />} />
    <Route path="settings" element={<SettingsPage />} />
  </Route>
</Routes>

// DashboardLayout.tsx
function DashboardLayout() {
  return (
    <div>
      <nav>导航</nav>
      <Outlet />  {/* 子路由渲染在这里 */}
    </div>
  );
}
```

### Next.js App Router

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div>
      <nav>导航</nav>
      {children}  {/* 类似于 <Outlet /> */}
    </div>
  );
}

// app/dashboard/page.tsx
export default function DashboardPage() {
  return <div>用户列表</div>;
}

// app/dashboard/client-example/page.tsx
export default function ClientExamplePage() {
  return <div>Client 示例</div>;
}
```

---

## 关键概念

### 1. `layout.tsx` 的特点

- ✅ **共享状态**：布局组件在路由切换时不会重新挂载
- ✅ **嵌套渲染**：子路由内容通过 `{children}` 渲染
- ✅ **可以嵌套**：可以有多个层级的 layout
- ✅ **支持 Server/Client Component**：可以是 Server 或 Client Component

### 2. 路由匹配规则

| 文件路径 | URL | 说明 |
|---------|-----|------|
| `app/dashboard/page.tsx` | `/dashboard` | 索引路由 |
| `app/dashboard/layout.tsx` | - | 布局（不生成路由） |
| `app/dashboard/client-example/page.tsx` | `/dashboard/client-example` | 嵌套路由 |
| `app/dashboard/settings/page.tsx` | `/dashboard/settings` | 嵌套路由 |

### 3. 多层嵌套示例

```
app/
  dashboard/
    layout.tsx              ← 第一层布局
    page.tsx                 ← /dashboard
    analytics/
      layout.tsx             ← 第二层布局（嵌套）
      page.tsx               ← /dashboard/analytics
      reports/
        page.tsx             ← /dashboard/analytics/reports
```

渲染顺序：
1. `dashboard/layout.tsx` 渲染
2. `dashboard/analytics/layout.tsx` 渲染（嵌套在第一个 layout 中）
3. `dashboard/analytics/reports/page.tsx` 渲染（嵌套在第二个 layout 中）

---

## 实际应用示例

### 创建 Dashboard 布局

```typescript
// app/dashboard/layout.tsx
import DashboardNav from "@/components/DashboardNav";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <DashboardNav />  {/* 共享导航 */}
      <main className="py-8 px-4">
        {children}  {/* 子路由内容 */}
      </main>
    </div>
  );
}
```

### 创建导航组件

```typescript
// components/DashboardNav.tsx
'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardNav() {
  const pathname = usePathname();
  
  return (
    <nav>
      <Link href="/dashboard">用户列表</Link>
      <Link href="/dashboard/client-example">Client 示例</Link>
      <Link href="/dashboard/settings">设置</Link>
    </nav>
  );
}
```

---

## 优势

1. **代码复用**：共享布局、导航、侧边栏等
2. **状态保持**：布局组件在路由切换时保持状态
3. **性能优化**：只重新渲染变化的部分
4. **类型安全**：TypeScript 完全支持
5. **自动嵌套**：无需手动配置路由

---

## 注意事项

1. **`layout.tsx` 必须导出 `children`**：这是子路由的占位符
2. **布局可以是 Server 或 Client Component**：根据需要选择
3. **布局不会重新挂载**：在子路由切换时保持状态
4. **可以使用多个 `loading.tsx`**：每个路由段都可以有自己的加载状态

---

## 完整示例结构

```
app/
  dashboard/
    layout.tsx              ← Dashboard 共享布局
    page.tsx                 ← /dashboard（用户列表）
    loading.tsx              ← Dashboard 加载状态
    client-example/
      page.tsx               ← /dashboard/client-example
    settings/
      page.tsx               ← /dashboard/settings
      loading.tsx            ← Settings 专用加载状态（可选）
```

访问 `/dashboard` 时：
- 渲染 `dashboard/layout.tsx`
- 在 `{children}` 位置渲染 `dashboard/page.tsx`

访问 `/dashboard/client-example` 时：
- 渲染 `dashboard/layout.tsx`（保持状态）
- 在 `{children}` 位置渲染 `dashboard/client-example/page.tsx`
