'use client';

// 方法 5: URL Search Params
// 通过 URL 参数传递状态，支持浏览器前进后退和分享

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function Method5URLParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [filter, setFilter] = useState(searchParams.get('filter') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'name');

  useEffect(() => {
    const params = new URLSearchParams();
    if (filter !== 'all') params.set('filter', filter);
    if (sort !== 'name') params.set('sort', sort);
    router.push(`?${params.toString()}`, { scroll: false });
  }, [filter, sort, router]);

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 5: URL Search Params
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            通过 URL 查询参数传递状态。Server Component 可以通过
            searchParams 读取，Client Component 可以通过 useSearchParams 读取和更新。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// Server Component
export default function Page({ searchParams }) {
  const filter = searchParams.filter || 'all';
  return <div>Filter: {filter}</div>;
}

// Client Component
'use client';
import { useSearchParams } from 'next/navigation';

export default function Component() {
  const searchParams = useSearchParams();
  const filter = searchParams.get('filter');
  return <div>Filter: {filter}</div>;
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 支持浏览器前进后退</li>
            <li>• 可以分享带状态的 URL</li>
            <li>• Server 和 Client 都可以访问</li>
            <li>• 适合筛选、排序、分页等状态</li>
            <li>• SEO 友好</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• URL 长度限制</li>
            <li>• 不适合敏感数据</li>
            <li>• 只能传递字符串</li>
            <li>• 需要手动序列化/反序列化</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 筛选和排序</li>
            <li>• 分页</li>
            <li>• 搜索查询</li>
            <li>• 需要分享的状态</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">筛选:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border rounded bg-white dark:bg-zinc-900"
            >
              <option value="all">全部</option>
              <option value="active">活跃</option>
              <option value="inactive">非活跃</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">排序:</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 border rounded bg-white dark:bg-zinc-900"
            >
              <option value="name">按名称</option>
              <option value="date">按日期</option>
              <option value="email">按邮箱</option>
            </select>
          </div>
          <div className="p-3 bg-zinc-900 text-zinc-100 rounded text-xs">
            当前 URL: ?filter={filter}&sort={sort}
          </div>
        </div>
      </div>
    </div>
  );
}
