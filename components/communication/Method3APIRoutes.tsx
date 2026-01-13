'use client';

// 方法 3: API Routes
// 使用标准的 RESTful API，通过 fetch 调用

import { useState } from 'react';

export default function Method3APIRoutes() {
  const [data, setData] = useState<{ users?: unknown[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('请求失败');
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 3: API Routes
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            创建标准的 RESTful API 端点，Client Component 通过 fetch 调用。
            类似于传统的后端 API。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// API Route: app/api/users/route.ts
export async function GET() {
  const users = await getUsers();
  return NextResponse.json({ users });
}

// Client Component
'use client';
export default function Component() {
  const fetchData = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
  };
  return <button onClick={fetchData}>获取数据</button>;
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 标准的 RESTful API</li>
            <li>• 可以被外部应用调用</li>
            <li>• 支持所有 HTTP 方法</li>
            <li>• 适合复杂的 API 场景</li>
            <li>• 可以使用中间件和缓存策略</li>
            <li>• 支持 WebSocket、SSE 等</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 需要额外的网络请求</li>
            <li>• 代码量较多（需要处理错误、加载状态）</li>
            <li>• 类型安全需要手动定义</li>
            <li>• 需要手动处理序列化</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 需要外部调用的 API</li>
            <li>• 复杂的 RESTful API</li>
            <li>• 需要缓存和重新验证的场景</li>
            <li>• 第三方集成</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? '加载中...' : '调用 API'}
          </button>
          {error && (
            <p className="text-sm text-red-600 dark:text-red-400">错误: {error}</p>
          )}
          {data && (
            <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
