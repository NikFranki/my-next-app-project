'use client';

// 方法 7: useOptimistic Hook - 乐观更新
// Next.js 15+ 的新特性，用于实现乐观 UI 更新

import { useOptimistic, useState, useTransition } from 'react';
import { updateUserAction } from '@/app/actions/users';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Method7Optimistic() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: '张三', email: 'zhangsan@example.com' },
    { id: 2, name: '李四', email: 'lisi@example.com' },
  ]);

  // useOptimistic: 立即更新 UI，然后同步到服务器
  const [optimisticUsers, updateOptimisticUsers] = useOptimistic(
    users,
    (state, newUser: User) => {
      // 立即更新 UI（乐观更新）
      return state.map(user => 
        user.id === newUser.id ? newUser : user
      );
    }
  );

  const [isPending, startTransition] = useTransition();

  const handleUpdate = async (id: number, newName: string) => {
    const newUser = { id, name: newName, email: users.find(u => u.id === id)!.email };
    
    // 乐观更新：立即更新 UI
    updateOptimisticUsers(newUser);
    
    // 在后台同步到服务器
    startTransition(async () => {
      await updateUserAction(id, { name: newName });
      // 更新实际状态
      setUsers(prev => prev.map(u => u.id === id ? newUser : u));
    });
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 7: useOptimistic Hook（乐观更新）
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            useOptimistic 允许在服务器操作完成之前立即更新 UI，
            提供更好的用户体验。如果操作失败，会自动回滚。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`import { useOptimistic, useTransition } from 'react';

export default function Component() {
  const [users, setUsers] = useState([...]);
  
  // 乐观更新
  const [optimisticUsers, updateOptimistic] = useOptimistic(
    users,
    (state, newUser) => {
      // 立即更新 UI
      return state.map(u => 
        u.id === newUser.id ? newUser : u
      );
    }
  );
  
  const [isPending, startTransition] = useTransition();
  
  const handleUpdate = async (id, newName) => {
    // 1. 立即更新 UI（乐观）
    updateOptimistic({ id, name: newName });
    
    // 2. 后台同步到服务器
    startTransition(async () => {
      await updateUser(id, { name: newName });
      setUsers(prev => [...]);
    });
  };
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 立即响应用户操作，体验流畅</li>
            <li>• 自动回滚机制（如果失败）</li>
            <li>• 减少加载状态的需要</li>
            <li>• Next.js 15+ 原生支持</li>
            <li>• 适合频繁更新的场景</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 需要处理回滚逻辑</li>
            <li>• 可能导致数据不一致（如果失败）</li>
            <li>• 需要 Next.js 15+</li>
            <li>• 不适合关键操作（如支付）</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 点赞、收藏等快速操作</li>
            <li>• 评论、消息发送</li>
            <li>• 需要即时反馈的 UI 更新</li>
            <li>• 非关键数据更新</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-3">
          <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            {isPending && <span className="text-blue-500">⏳ 同步中...</span>}
            {!isPending && <span className="text-green-500">✅ 已同步</span>}
          </div>
          <div className="space-y-2">
            {optimisticUsers.map(user => (
              <div 
                key={user.id} 
                className="flex items-center justify-between p-3 bg-white dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700"
              >
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-xs text-zinc-500">{user.email}</div>
                </div>
                <button
                  onClick={() => handleUpdate(user.id, `${user.name} (已更新)`)}
                  disabled={isPending}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
                >
                  乐观更新
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
