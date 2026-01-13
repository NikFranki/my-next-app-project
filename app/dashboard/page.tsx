// Server Component - 默认异步，可以直接在组件中获取数据
// 注意：这个页面会嵌套在 dashboard/layout.tsx 中
import { getUsers } from "@/lib/db";
import UserCRUD from "@/components/UserCRUD";

export default async function DashboardPage() {
  // Server Component 中可以直接使用 async/await 获取初始数据
  const initialUsers = await getUsers();

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-8">
        用户管理
      </h1>
      
      {/* CRUD 组件 */}
      <UserCRUD initialUsers={initialUsers} />
    </div>
  );
}
