'use client';

// 方法 11: Middleware - 请求拦截和修改
// 在请求到达页面之前进行拦截和处理

export default function Method11Middleware() {
  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 11: Middleware（请求拦截）
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Middleware 在请求到达页面之前运行，可以修改请求、重定向、添加 headers 等。
            用于认证、国际化、A/B 测试等场景。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. 认证检查
  const token = request.cookies.get('token');
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // 2. 添加自定义 header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-custom-header', 'custom-value');
  
  // 3. 国际化重定向
  const locale = request.nextUrl.pathname.split('/')[1];
  if (!['en', 'zh'].includes(locale)) {
    return NextResponse.redirect(new URL('/zh' + request.nextUrl.pathname, request.url));
  }
  
  // 4. A/B 测试
  const variant = request.cookies.get('ab-variant') || 'A';
  requestHeaders.set('x-ab-variant', variant);
  
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

// 配置匹配规则
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 在请求到达页面前处理</li>
            <li>• 可以修改请求和响应</li>
            <li>• 适合认证和授权</li>
            <li>• 支持重定向和重写</li>
            <li>• 可以添加自定义 headers</li>
            <li>• 性能好（边缘函数）</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 只在 Edge Runtime 运行</li>
            <li>• 不能访问 Node.js API</li>
            <li>• 调试相对困难</li>
            <li>• 需要仔细配置匹配规则</li>
            <li>• 可能影响性能（如果逻辑复杂）</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 认证和授权检查</li>
            <li>• 国际化路由</li>
            <li>• A/B 测试</li>
            <li>• 请求日志和监控</li>
            <li>• 添加安全 headers</li>
            <li>• 基于地理位置的重定向</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <div className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2">
            <p>
              <strong>注意：</strong>Middleware 文件应该放在项目根目录：
            </p>
            <code className="block p-2 bg-zinc-900 text-zinc-100 rounded text-xs">
              middleware.ts
            </code>
            <p>
              Middleware 会在每个请求时运行，包括静态资源请求。
              使用 <code>config.matcher</code> 来限制哪些路由需要运行 Middleware。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
