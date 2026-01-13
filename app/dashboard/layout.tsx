// Dashboard 布局组件 - 所有 dashboard 下的路由都会共享这个布局
// 类似于 React Router 的 <Outlet /> 或 <Routes> 嵌套
// 注意：layout.tsx 默认是 Server Component
// 如果需要使用客户端功能（如 usePathname），应该在子组件中使用
import DashboardNav from "@/components/DashboardNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Dashboard 共享导航栏 */}
      <DashboardNav />
      
      {/* 子路由内容会渲染在这里 */}
      <main className="py-8 px-4">
        {children}
      </main>
    </div>
  );
}
