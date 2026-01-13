// 演示页面：展示 Client Component 如何获取服务器数据
// 注意：这个页面会嵌套在 dashboard/layout.tsx 中
import UserListClient from "@/components/UserListClient";

export default function ClientExamplePage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-4">
        Client Component 获取服务器数据示例
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        这个页面展示了 Client Component 如何通过 API Routes 和 Server Actions 获取服务器数据
      </p>
      
      <UserListClient />
    </div>
  );
}
