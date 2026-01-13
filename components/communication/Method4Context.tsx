'use client';

// 方法 4: Context API
// 用于 Client Component 之间共享状态，解决 props drilling 问题

import { createContext, useContext, useState, ReactNode } from 'react';

// 创建 Context
interface AppContextType {
  user: { name: string; email: string } | null;
  setUser: (user: { name: string; email: string } | null) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider 组件
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AppContext.Provider value={{ user, setUser, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

// 演示组件
function ChildComponent1() {
  const { user, setUser } = useApp();
  
  return (
    <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded">
      <h4 className="font-medium mb-2">子组件 1</h4>
      <p className="text-sm mb-2">用户: {user?.name || '未设置'}</p>
      <button
        onClick={() => setUser({ name: '张三', email: 'zhangsan@example.com' })}
        className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
      >
        设置用户
      </button>
    </div>
  );
}

function ChildComponent2() {
  const { user, theme, toggleTheme } = useApp();
  
  return (
    <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded">
      <h4 className="font-medium mb-2">子组件 2</h4>
      <p className="text-sm mb-2">用户: {user?.name || '未设置'}</p>
      <p className="text-sm mb-2">主题: {theme}</p>
      <button
        onClick={toggleTheme}
        className="px-3 py-1 bg-purple-500 text-white rounded text-sm"
      >
        切换主题
      </button>
    </div>
  );
}

export default function Method4Context() {
  return (
    <AppProvider>
      <div>
        <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
          方法 4: Context API
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Context API 用于在 Client Component 树中共享状态，
              避免 props drilling。但只能用于 Client Component 之间。
            </p>
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
            <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// 创建 Context
const AppContext = createContext();

// Provider
export function AppProvider({ children }) {
  const [state, setState] = useState();
  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
}

// 使用
function Component() {
  const { state } = useContext(AppContext);
  return <div>{state}</div>;
}`}
            </pre>
          </div>

          <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
            <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
            <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
              <li>• 解决 props drilling 问题</li>
              <li>• 多个组件共享状态</li>
              <li>• React 原生支持</li>
              <li>• 适合全局状态（主题、用户信息等）</li>
            </ul>
          </div>

          <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
            <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
            <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
              <li>• 只能用于 Client Component</li>
              <li>• 不能直接连接 Server Component</li>
              <li>• 可能导致不必要的重新渲染</li>
              <li>• 复杂状态管理不如状态管理库</li>
            </ul>
          </div>

          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
            <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
              <li>• Client Component 之间共享状态</li>
              <li>• 主题、用户信息等全局状态</li>
              <li>• 避免深度 props drilling</li>
              <li>• 简单的状态管理需求</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChildComponent1 />
            <ChildComponent2 />
          </div>
        </div>
      </div>
    </AppProvider>
  );
}
