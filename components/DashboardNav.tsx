'use client';

// Dashboard 导航组件 - Client Component（因为需要使用 usePathname）
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: '/dashboard', label: '用户列表' },
  { href: '/dashboard/client-example', label: 'Client 示例' },
  { href: '/dashboard/communication', label: '通信机制' },
  { href: '/dashboard/settings', label: '设置' },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Dashboard
            </h2>
          </div>
          
          <div className="flex gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
