// 另一个嵌套路由示例 - /dashboard/settings
// 这个页面也会使用 dashboard/layout.tsx 的布局

export default function SettingsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-4">
        设置页面
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        这是另一个嵌套在 Dashboard 下的页面示例
      </p>
      
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
          设置选项
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              用户名
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
              placeholder="请输入用户名"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              邮箱
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
              placeholder="请输入邮箱"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
