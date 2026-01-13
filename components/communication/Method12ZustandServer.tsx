'use client';

// 方法 12: Zustand 与 Server Component 的配合
// 演示如何在 Server Component 和 Client Component 之间使用 Zustand

import { useEffect } from 'react';

// 模拟 Zustand store（实际项目中需要安装 zustand）
// import { create } from 'zustand';

interface ZustandStore {
  count: number;
  user: { name: string; email: string } | null;
  serverData: any;
  increment: () => void;
  setUser: (user: { name: string; email: string }) => void;
  setServerData: (data: any) => void;
}

// 模拟 Zustand store
function createZustandStore(initialData?: any) {
  let state: ZustandStore = {
    count: 0,
    user: null,
    serverData: initialData || null,
    increment: () => {
      state.count += 1;
    },
    setUser: (user) => {
      state.user = user;
    },
    setServerData: (data) => {
      state.serverData = data;
    },
  };
  
  return state;
}

export default function Method12ZustandServer() {
  const store = createZustandStore({ message: '来自服务器的初始数据' });

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 12: Zustand 与 Server Component
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-500">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">
            ❌ 不能：直接在 Server Component 中使用 Zustand
          </h4>
          <p className="text-sm text-red-800 dark:text-red-200 mb-3">
            <strong>原因：</strong>Zustand 依赖于 React Hooks（useState, useEffect），
            而 Server Component 不能使用 Hooks。
          </p>
          
          <div className="bg-red-100 dark:bg-red-900/40 p-3 rounded text-xs">
            <p className="font-mono text-red-900 dark:text-red-100 mb-2">
              ❌ 这样不行：
            </p>
            <pre className="bg-red-900 text-red-100 p-2 rounded overflow-x-auto">
{`// Server Component
import { useStore } from '@/store';

export default async function ServerComponent() {
  const count = useStore(state => state.count); // ❌ 错误！
  // Server Component 不能使用 Hooks
  return <div>{count}</div>;
}`}
            </pre>
          </div>
        </div>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
            ✅ 可以：通过 Client Component 使用 Zustand
          </h4>
          <p className="text-sm text-green-800 dark:text-green-200 mb-3">
            Zustand 只能在 Client Component 中使用，但可以通过以下方式与 Server Component 配合：
          </p>

          <div className="space-y-3">
            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 1: Server Component 传递初始数据
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Server Component
export default async function ServerComponent() {
  const initialData = await getData(); // 服务器端获取数据
  
  return (
    <ClientComponent initialData={initialData} /> // ✅ 传递初始数据
  );
}

// Client Component
'use client';
import { useStore } from '@/store';

export default function ClientComponent({ initialData }) {
  const { setServerData, serverData } = useStore();
  
  useEffect(() => {
    // 初始化 Zustand store
    setServerData(initialData);
  }, [initialData]);
  
  return <div>{serverData?.message}</div>;
}`}
              </pre>
            </div>

            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 2: 使用 Server Actions 更新状态
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Server Action
'use server';
export async function updateData(newData: any) {
  // 服务器端处理
  await saveData(newData);
  return { success: true, data: newData };
}

// Client Component
'use client';
import { useStore } from '@/store';
import { updateData } from '@/app/actions';

export default function ClientComponent() {
  const { setServerData } = useStore();
  
  const handleUpdate = async () => {
    const result = await updateData({ count: 1 });
    if (result.success) {
      setServerData(result.data); // ✅ 更新 Zustand store
    }
  };
  
  return <button onClick={handleUpdate}>更新</button>;
}`}
              </pre>
            </div>

            <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded">
              <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                方案 3: 使用 Cookies 同步状态
              </p>
              <pre className="text-xs bg-green-900 text-green-100 p-2 rounded overflow-x-auto">
{`// Server Component
import { cookies } from 'next/headers';

export default async function ServerComponent() {
  const cookieStore = await cookies();
  const theme = cookieStore.get('theme')?.value || 'light';
  
  return <ClientComponent initialTheme={theme} />;
}

// Client Component
'use client';
import { useStore } from '@/store';
import { useCookies } from 'react-cookie';

export default function ClientComponent({ initialTheme }) {
  const { theme, setTheme } = useStore();
  const [cookies, setCookie] = useCookies(['theme']);
  
  useEffect(() => {
    setTheme(initialTheme); // ✅ 从 Server 初始化
  }, [initialTheme]);
  
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    setCookie('theme', newTheme); // ✅ 同步到 Cookie
  };
  
  return <button onClick={() => handleThemeChange('dark')}>切换主题</button>;
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
            💡 最佳实践：混合使用
          </h4>
          <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
            实际项目中，通常这样配合使用：
          </p>
          
          <div className="bg-blue-100 dark:bg-blue-900/40 p-3 rounded text-xs">
            <pre className="bg-blue-900 text-blue-100 p-2 rounded overflow-x-auto">
{`// 1. Server Component 获取初始数据
export default async function Page() {
  const initialData = await getData();
  return <App initialData={initialData} />;
}

// 2. Client Component 使用 Zustand
'use client';
import { useStore } from '@/store';

export default function App({ initialData }) {
  const { setServerData, serverData } = useStore();
  
  useEffect(() => {
    setServerData(initialData); // 初始化
  }, []);
  
  return <div>{/* UI */}</div>;
}

// 3. 更新时使用 Server Actions
const handleUpdate = async () => {
  const result = await updateData();
  setServerData(result.data); // 更新 Zustand
};`}
            </pre>
          </div>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">
            总结
          </h4>
          <ul className="text-sm text-zinc-700 dark:text-zinc-300 space-y-2">
            <li>
              <strong>❌ 不能：</strong>直接在 Server Component 中使用 Zustand
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                原因：Server Component 不能使用 Hooks
              </span>
            </li>
            <li>
              <strong>✅ 可以：</strong>在 Client Component 中使用 Zustand
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                通过 props 接收 Server Component 的初始数据
              </span>
            </li>
            <li>
              <strong>✅ 配合：</strong>使用 Server Actions 更新状态
              <br />
              <span className="text-zinc-500 dark:text-zinc-400">
                Server Actions 更新数据后，更新 Zustand store
              </span>
            </li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
            ⚠️ 注意事项
          </h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• Zustand store 只在客户端存在，服务器端无法访问</li>
            <li>• 需要持久化的状态应该存储在数据库或 Cookie 中</li>
            <li>• 初始数据应该从 Server Component 传递，而不是在 Client Component 中 fetch</li>
            <li>• 使用 Server Actions 更新数据后，记得同步更新 Zustand store</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
