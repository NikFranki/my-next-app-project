'use client';

// 用户 CRUD 组件
import { useState, useEffect, useTransition } from 'react';
import { 
  fetchUsers, 
  searchUsersAction,
  createUserAction, 
  updateUserAction, 
  deleteUserAction,
  getUserByIdAction 
} from '@/app/actions/users';
import UserModal from './UserModal';

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function UserCRUD({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // 加载用户列表
  const loadUsers = async () => {
    startTransition(async () => {
      const result = await fetchUsers();
      if (result.success && result.data) {
        setUsers(result.data);
      }
    });
  };

  // 搜索用户
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadUsers();
      return;
    }

    startTransition(async () => {
      const result = await searchUsersAction(searchTerm);
      if (result.success && result.data) {
        setUsers(result.data);
      } else {
        setMessage({ type: 'error', text: result.error || '搜索失败' });
      }
    });
  };

  // 打开创建弹窗
  const handleCreate = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  // 打开编辑弹窗
  const handleEdit = async (id: number) => {
    startTransition(async () => {
      const result = await getUserByIdAction(id);
      if (result.success && result.data) {
        setEditingUser(result.data);
        setIsModalOpen(true);
      } else {
        setMessage({ type: 'error', text: result.error || '获取用户失败' });
      }
    });
  };

  // 删除用户
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个用户吗？')) {
      return;
    }

    startTransition(async () => {
      const result = await deleteUserAction(id);
      if (result.success) {
        setMessage({ type: 'success', text: result.message || '删除成功' });
        await loadUsers();
      } else {
        setMessage({ type: 'error', text: result.error || '删除失败' });
      }
    });
  };

  // 处理表单提交（创建或更新）
  const handleSubmit = async (data: { name: string; email: string }) => {
    startTransition(async () => {
      let result;
      if (editingUser) {
        // 更新
        result = await updateUserAction(editingUser.id, data);
      } else {
        // 创建
        result = await createUserAction(data);
      }

      if (result.success) {
        setMessage({ type: 'success', text: result.message || '操作成功' });
        setIsModalOpen(false);
        setEditingUser(null);
        await loadUsers();
      } else {
        setMessage({ type: 'error', text: result.error || '操作失败' });
      }
    });
  };

  // 关闭消息提示
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="space-y-4">
      {/* 消息提示 */}
      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* 操作栏 */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* 搜索框 */}
        <div className="flex-1 flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="搜索姓名或邮箱..."
            className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            disabled={isPending}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? '搜索中...' : '搜索'}
          </button>
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                loadUsers();
              }}
              className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600"
            >
              清除
            </button>
          )}
        </div>

        {/* 创建按钮 */}
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          + 创建用户
        </button>
      </div>

      {/* 用户列表 */}
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-zinc-100 dark:bg-zinc-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  姓名
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  邮箱
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  创建时间
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400">
                    {isPending ? '加载中...' : '暂无用户数据'}
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-100">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600 dark:text-zinc-400">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600 dark:text-zinc-400">
                      {new Date(user.createdAt).toLocaleString('zh-CN')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(user.id)}
                          disabled={isPending}
                          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          编辑
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          disabled={isPending}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="text-sm text-zinc-600 dark:text-zinc-400">
        共 {users.length} 位用户
      </div>

      {/* 弹窗 */}
      {isModalOpen && (
        <UserModal
          user={editingUser}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }}
          onSubmit={handleSubmit}
          isPending={isPending}
        />
      )}
    </div>
  );
}
