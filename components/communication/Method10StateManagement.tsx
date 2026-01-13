'use client';

// 方法 10: 状态管理库 - Zustand / Redux
// 用于复杂的状态管理和跨组件通信

import { useState } from 'react';

// 模拟 Zustand store（实际项目中需要安装 zustand）
interface Store {
  count: number;
  user: { name: string; email: string } | null;
  increment: () => void;
  decrement: () => void;
  setUser: (user: { name: string; email: string }) => void;
}

// 模拟简单的状态管理
function createStore() {
  let state = {
    count: 0,
    user: null as { name: string; email: string } | null,
  };
  
  const listeners = new Set<() => void>();
  
  return {
    getState: () => state,
    setState: (updater: unknown) => {
      if (typeof updater === 'function') {
        state = updater(state);
      } else if (updater && typeof updater === 'object') {
        state = { ...state, ...updater as Partial<typeof state> };
      }
      listeners.forEach(listener => listener());
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

const store = createStore();

export default function Method10StateManagement() {
  const [, forceUpdate] = useState({});
  
  // 订阅状态变化
  useState(() => {
    const unsubscribe = store.subscribe(() => {
      forceUpdate({});
    });
    return unsubscribe;
  });

  const state = store.getState();

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 10: 状态管理库（Zustand / Redux）
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            使用 Zustand、Redux 等状态管理库管理全局状态，
            实现跨组件的状态共享和更新。适合复杂应用的状态管理。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码（Zustand）</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// store.ts
import { create } from 'zustand';

interface Store {
  count: number;
  user: User | null;
  increment: () => void;
  setUser: (user: User) => void;
}

export const useStore = create<Store>((set) => ({
  count: 0,
  user: null,
  increment: () => set((state) => ({ 
    count: state.count + 1 
  })),
  setUser: (user) => set({ user }),
}));

// Component.tsx
'use client';
import { useStore } from '@/store';

export default function Component() {
  const { count, increment, user } = useStore();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <p>User: {user?.name}</p>
    </div>
  );
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 集中式状态管理</li>
            <li>• 跨组件共享状态</li>
            <li>• 时间旅行调试（Redux DevTools）</li>
            <li>• 可预测的状态更新</li>
            <li>• 适合大型应用</li>
            <li>• Zustand 轻量级，Redux 功能强大</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 增加项目复杂度</li>
            <li>• 学习曲线（特别是 Redux）</li>
            <li>• 可能过度使用（简单场景不需要）</li>
            <li>• Redux 需要大量样板代码</li>
            <li>• 不能直接连接 Server Component</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 大型应用的全局状态</li>
            <li>• 复杂的业务逻辑</li>
            <li>• 需要状态持久化</li>
            <li>• 多个页面共享状态</li>
            <li>• 需要调试工具支持</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-4">
          <div className="p-4 bg-white dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700">
            <h4 className="font-medium mb-2">计数器: {state.count}</h4>
            <div className="flex gap-2">
              <button
                onClick={() => store.setState({ count: state.count + 1 })}
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
              >
                +1
              </button>
              <button
                onClick={() => store.setState({ count: state.count - 1 })}
                className="px-3 py-1 bg-red-500 text-white rounded text-sm"
              >
                -1
              </button>
            </div>
          </div>
          
          <div className="p-4 bg-white dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700">
            <h4 className="font-medium mb-2">
              用户: {state.user ? state.user.name : '未设置'}
            </h4>
            <button
              onClick={() => store.setState({ 
                user: { name: '张三', email: 'zhangsan@example.com' } 
              })}
              className="px-3 py-1 bg-green-500 text-white rounded text-sm"
            >
              设置用户
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
