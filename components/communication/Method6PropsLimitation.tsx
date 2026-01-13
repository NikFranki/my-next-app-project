'use client';

// 方法 6: Props 传递的限制 - Client Component → Server Component
// 演示为什么不能直接传递，以及替代方案

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Method6PropsLimitation() {
  const [clientData, setClientData] = useState('客户端数据');
  const router = useRouter();

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 6: Props 传递的限制
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-500">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">
            ❌ 不能：Client Component → Server Component（通过 Props）
          </h4>
          <p className="text-sm text-red-800 dark:text-red-200 mb-3">
            <strong>原因：</strong>Server Component 在服务器端渲染，无法接收客户端的动态状态。
          </p>
          
          <div className="bg-red-100 dark:bg-red-900/40 p-3 rounded text-xs">
            <p className="font-mono text-red-900 dark:text-red-100 mb-2">
              ❌ 这样不行：
            </p>
            <pre className="bg-red-900 text-red-100 p-2 rounded overflow-x-auto">
{`// Client Component
'use client';
export default function ClientComp() {
  const [data] = useState('客户端数据');
  return <ServerComp data={data} />; // ❌ 错误！
}

// Server Component
export default function ServerComp({ data }) {
  return <div>{data}</div>; // ❌ 无法接收客户端状态
}`}
            </pre>
          </div>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
            ✅ 可以：Server Component → Client Component（通过 Props）
          </h4>
          <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
            Server Component 可以传递数据给 Client Component，因为数据在服务器端已经准备好。
          </p>
          
          <div className="bg-blue-100 dark:bg-blue-900/40 p-3 rounded text-xs">
            <p className="font-mono text-blue-900 dark:text-blue-100 mb-2">
              ✅ 这样可以：
            </p>
            <pre className="bg-blue-900 text-blue-100 p-2 rounded overflow-x-auto">
{`// Server Component
export default async function ServerComp() {
  const data = await getData(); // 服务器端获取
  return <ClientComp data={data} />; // ✅ 正确！
}

// Client Component
'use client';
export default function ClientComp({ data }) {
  return <div>{data}</div>; // ✅ 可以接收
}`}
            </pre>
          </div>
        </div>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
            ✅ 替代方案：Client Component → Server Component
          </h4>
          <p className="text-sm text-green-800 dark:text-green-200 mb-3">
            虽然不能直接通过 props 传递，但可以通过以下方式实现：
          </p>

          <div className="space-y-3">
            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 1: Server Actions
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Client Component
'use client';
import { updateData } from '@/app/actions';

export default function ClientComp() {
  const handleClick = async () => {
    await updateData('新数据'); // ✅ 调用 Server Action
  };
  return <button onClick={handleClick}>更新</button>;
}`}
              </pre>
            </div>

            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 2: URL Search Params
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Client Component
'use client';
import { useRouter } from 'next/navigation';

export default function ClientComp() {
  const router = useRouter();
  const updateURL = () => {
    router.push('?filter=active'); // ✅ 更新 URL
  };
  return <button onClick={updateURL}>筛选</button>;
}

// Server Component 读取
export default function ServerComp({ searchParams }) {
  const filter = searchParams.filter; // ✅ 读取 URL 参数
  return <div>{filter}</div>;
}`}
              </pre>
            </div>

            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 3: API Routes
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Client Component
'use client';
export default function ClientComp() {
  const sendData = async () => {
    await fetch('/api/data', {
      method: 'POST',
      body: JSON.stringify({ data: '新数据' })
    }); // ✅ 调用 API
  };
  return <button onClick={sendData}>发送</button>;
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
            💡 特殊情况：Children Pattern
          </h4>
          <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-3">
            虽然不能传递 props，但可以通过 children 模式传递 JSX：
          </p>
          
          <div className="bg-yellow-100 dark:bg-yellow-900/40 p-3 rounded text-xs">
            <pre className="bg-yellow-900 text-yellow-100 p-2 rounded overflow-x-auto">
{`// Server Component
export default function ServerComp({ children }) {
  return <div>{children}</div>; // ✅ 可以接收 children
}

// Client Component
'use client';
export default function ClientComp() {
  return (
    <ServerComp>
      <div>这是客户端渲染的内容</div> {/* ✅ 可以传递 */}
    </ServerComp>
  );
}`}
            </pre>
            <p className="text-yellow-800 dark:text-yellow-200 mt-2 text-xs">
              注意：children 中的内容会在客户端渲染，但 Server Component 的容器在服务器端渲染。
            </p>
          </div>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">
            核心概念总结
          </h4>
          <ul className="text-sm text-zinc-700 dark:text-zinc-300 space-y-2">
            <li>
              <strong>✅ Server → Client：</strong>可以通过 props 传递数据
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                原因：数据在服务器端已经准备好，可以序列化传递
              </span>
            </li>
            <li>
              <strong>❌ Client → Server：</strong>不能通过 props 传递数据
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                原因：Server Component 在服务器端渲染，无法访问客户端状态
              </span>
            </li>
            <li>
              <strong>✅ 替代方案：</strong>使用 Server Actions、URL Params 或 API Routes
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                这些方式通过网络请求实现客户端到服务器的通信
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
