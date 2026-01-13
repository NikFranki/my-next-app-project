'use client';

// Client Component 获取服务器数据的三种方法示例

import { useState, useEffect } from 'react';
import { fetchUsers } from '@/app/actions/users';

interface User {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
}

export default function UserListClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState<'api' | 'server-action'>('api');

  // 方法一：使用 API Route Handler (fetch)
  const fetchUsersFromAPI = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/users');
      
      if (!response.ok) {
        throw new Error('获取数据失败');
      }
      
      const data = await response.json();
      setUsers(data.users);
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
    } finally {
      setLoading(false);
    }
  };

  // 方法二：使用 Server Action
  const fetchUsersFromServerAction = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchUsers();
      
      if (result.success && result.data) {
        setUsers(result.data);
      } else {
        throw new Error(result.error || '获取数据失败');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
    } finally {
      setLoading(false);
    }
  };

  // 根据选择的方法获取数据
  useEffect(() => {
    if (method === 'api') {
      fetchUsersFromAPI();
    } else {
      fetchUsersFromServerAction();
    }
  }, [method]);

  return (
    <div className="mt-8 p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
      <div className="mb-4 flex gap-4 items-center">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          Client Component 获取数据示例
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setMethod('api')}
            className={`px-4 py-2 rounded text-sm ${
              method === 'api'
                ? 'bg-blue-500 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            API Route
          </button>
          <button
            onClick={() => setMethod('server-action')}
            className={`px-4 py-2 rounded text-sm ${
              method === 'server-action'
                ? 'bg-blue-500 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            Server Action
          </button>
        </div>
        <button
          onClick={() => {
            if (method === 'api') {
              fetchUsersFromAPI();
            } else {
              fetchUsersFromServerAction();
            }
          }}
          className="px-4 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600"
        >
          刷新
        </button>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">加载中...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-red-700 dark:text-red-400">
          错误: {error}
        </div>
      )}

      {!loading && !error && (
        <div>
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            当前使用方法: <strong>{method === 'api' ? 'API Route Handler' : 'Server Action'}</strong>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-100 dark:bg-zinc-800">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase">
                    ID
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase">
                    姓名
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase">
                    邮箱
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800">
                    <td className="px-4 py-2 text-sm text-zinc-900 dark:text-zinc-100">
                      {user.id}
                    </td>
                    <td className="px-4 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {user.name}
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {user.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
