'use client';

// 方法 8: Streaming & Suspense - 流式渲染
// 使用 Suspense 和 Streaming 实现渐进式数据加载

import { Suspense, useState, useEffect } from 'react';

// 模拟慢速数据获取
async function fetchSlowData(id: number, delay: number) {
  await new Promise(resolve => setTimeout(resolve, delay));
  return { id, name: `用户 ${id}`, loaded: true };
}

// 数据获取组件（模拟 Suspense 行为）
function DataComponent({ id, delay }: { id: number; delay: number }) {
  const [data, setData] = useState<{ id: number; name: string; loaded: boolean } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    fetchSlowData(id, delay).then(result => {
      setData(result);
      setIsLoading(false);
    });
  }, [id, delay]);

  if (isLoading) {
    return (
      <div className="p-3 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse">
        <div className="h-4 w-32 bg-zinc-300 dark:bg-zinc-700 rounded"></div>
      </div>
    );
  }

  return (
    <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded">
      ✅ {data?.name} 已加载
    </div>
  );
}

// 加载占位符
function LoadingSkeleton() {
  return (
    <div className="p-3 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse">
      <div className="h-4 w-32 bg-zinc-300 dark:bg-zinc-700 rounded"></div>
    </div>
  );
}

export default function Method8Streaming() {
  const [showStreaming, setShowStreaming] = useState(false);

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 8: Streaming & Suspense（流式渲染）
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Suspense 允许组件在等待数据时显示加载状态，
            Streaming 可以逐步渲染页面，而不是等待所有数据加载完成。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// Server Component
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
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 渐进式渲染，用户体验好</li>
            <li>• 不需要等待所有数据加载</li>
            <li>• 自动代码分割</li>
            <li>• 支持并行数据获取</li>
            <li>• 减少 Time to First Byte (TTFB)</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 需要合理设计 Suspense 边界</li>
            <li>• 可能导致布局闪烁</li>
            <li>• 需要处理加载状态</li>
            <li>• 复杂的数据依赖关系</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 多个独立数据源并行加载</li>
            <li>• 慢速 API 调用</li>
            <li>• 需要快速显示首屏内容</li>
            <li>• 大型应用的数据加载</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-3">
          <button
            onClick={() => setShowStreaming(!showStreaming)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            {showStreaming ? '隐藏' : '演示'} Streaming
          </button>
          
          {showStreaming && (
            <div className="space-y-2">
              <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                注意观察：不同组件在不同时间加载完成
              </div>
              <Suspense fallback={<LoadingSkeleton />}>
                <DataComponent id={1} delay={1000} />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <DataComponent id={2} delay={2000} />
              </Suspense>
              <Suspense fallback={<LoadingSkeleton />}>
                <DataComponent id={3} delay={1500} />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
