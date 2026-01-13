'use client';

// 方法 1: Props 传递 - Server Component → Client Component
// 这是最直接的方式，Server Component 通过 props 传递数据给 Client Component

import { useState } from 'react';

interface Method1Props {
  initialData?: string;
}

export default function Method1Props({ initialData = "初始数据" }: Method1Props) {
  const [localState, setLocalState] = useState(initialData);

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 1: Props 传递
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Server Component 获取数据后，通过 props 传递给 Client Component。
            这是 React 的标准单向数据流。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// Server Component
export default async function Page() {
  const data = await getData();
  return <ClientComponent data={data} />;
}

// Client Component
'use client';
export default function ClientComponent({ data }) {
  const [state, setState] = useState(data);
  return <div>{state}</div>;
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 简单直接，符合 React 标准模式</li>
            <li>• 类型安全（TypeScript）</li>
            <li>• 无需额外网络请求</li>
            <li>• 适合初始数据传递</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 只能单向传递（Server → Client）</li>
            <li>• 深度嵌套时 props drilling 问题</li>
            <li>• 不能实时更新（需要刷新页面）</li>
            <li>• 数据会序列化到 HTML 中</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 初始页面数据加载</li>
            <li>• 简单的数据展示</li>
            <li>• 1-2 层组件嵌套</li>
            <li>• 不需要实时更新的数据</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <strong>当前值：</strong>{localState}
          </p>
          <button
            onClick={() => setLocalState('本地状态已更新')}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            更新本地状态
          </button>
        </div>
      </div>
    </div>
  );
}
