// Loading UI - Next.js 会自动在 page.tsx 加载时显示这个组件
export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 标题骨架 */}
        <div className="h-9 w-48 bg-zinc-200 dark:bg-zinc-800 rounded mb-8 animate-pulse" />
        
        {/* 表格骨架 */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          {/* 表头 */}
          <div className="bg-zinc-100 dark:bg-zinc-800 px-6 py-3">
            <div className="flex gap-6">
              <div className="h-4 w-12 bg-zinc-300 dark:bg-zinc-700 rounded animate-pulse" />
              <div className="h-4 w-16 bg-zinc-300 dark:bg-zinc-700 rounded animate-pulse" />
              <div className="h-4 w-20 bg-zinc-300 dark:bg-zinc-700 rounded animate-pulse" />
              <div className="h-4 w-24 bg-zinc-300 dark:bg-zinc-700 rounded animate-pulse" />
            </div>
          </div>
          
          {/* 表格行骨架 */}
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="px-6 py-4">
                <div className="flex gap-6">
                  <div className="h-5 w-8 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                  <div className="h-5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                  <div className="h-5 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                  <div className="h-5 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* 底部统计骨架 */}
        <div className="mt-4 h-5 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  );
}
