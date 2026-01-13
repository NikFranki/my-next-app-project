'use client';

// 方法 2: Server Actions
// Client Component 可以直接调用 Server Actions，实现双向通信

import { useState } from 'react';
import { updateUserAction, deleteUserAction } from '@/app/actions/users';

export default function Method2ServerActions() {
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    setStatus('');
    try {
      const result = await updateUserAction(1, { name: '新名称' });
      if (result.success) {
        setStatus('✅ 更新成功');
      } else {
        setStatus('❌ ' + result.error);
      }
    } catch (error) {
      setStatus('❌ 操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    setStatus('');
    try {
      const result = await deleteUserAction(1);
      if (result.success) {
        setStatus('✅ 删除成功');
      } else {
        setStatus('❌ ' + result.error);
      }
    } catch (error) {
      setStatus('❌ 操作失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 2: Server Actions
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Client Component 可以直接调用标记为 'use server' 的函数。
            Next.js 会自动处理序列化和网络请求。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// Server Action
'use server';
export async function updateUser(id, data) {
  await db.user.update(id, data);
  return { success: true };
}

// Client Component
'use client';
import { updateUser } from '@/app/actions/users';

export default function Component() {
  const handleClick = async () => {
    await updateUser(1, { name: '新名称' });
  };
  return <button onClick={handleClick}>更新</button>;
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 类型安全，TypeScript 自动推断</li>
            <li>• 代码简洁，无需手动处理 fetch</li>
            <li>• 支持表单提交（form action）</li>
            <li>• 自动处理错误和加载状态</li>
            <li>• 支持渐进式增强</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 只能被 Next.js 应用内部调用</li>
            <li>• 不适合复杂的 RESTful API</li>
            <li>• 数据需要序列化（不能传递函数、Date 等）</li>
            <li>• 深度嵌套时调用链较长</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 表单提交和数据修改</li>
            <li>• 简单的 CRUD 操作</li>
            <li>• 需要类型安全的场景</li>
            <li>• 不需要外部调用的操作</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-3">
          <div className="flex gap-3">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? '处理中...' : '更新用户'}
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
            >
              {loading ? '处理中...' : '删除用户'}
            </button>
          </div>
          {status && (
            <p className="text-sm font-medium">{status}</p>
          )}
        </div>
      </div>
    </div>
  );
}
