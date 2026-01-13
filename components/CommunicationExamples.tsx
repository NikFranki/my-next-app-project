'use client';

// 通信机制演示组件
import { useState } from 'react';
import Method1Props from './communication/Method1Props';
import Method2ServerActions from './communication/Method2ServerActions';
import Method3APIRoutes from './communication/Method3APIRoutes';
import Method4Context from './communication/Method4Context';
import Method5URLParams from './communication/Method5URLParams';
import Method6PropsLimitation from './communication/Method6PropsLimitation';
import Method7Optimistic from './communication/Method7Optimistic';
import Method8Streaming from './communication/Method8Streaming';
import Method9WebSocket from './communication/Method9WebSocket';
import Method10StateManagement from './communication/Method10StateManagement';
import Method11Middleware from './communication/Method11Middleware';
import Method12ZustandServer from './communication/Method12ZustandServer';

type Method = 'props' | 'server-actions' | 'api-routes' | 'context' | 'url-params' | 'props-limitation' | 'optimistic' | 'streaming' | 'websocket' | 'state-management' | 'middleware' | 'zustand-server';

export default function CommunicationExamples() {
  const [selectedMethod, setSelectedMethod] = useState<Method>('props');

  const basicMethods = [
    { id: 'props' as Method, label: '1. Props 传递', description: '单向数据流，最简单直接' },
    { id: 'props-limitation' as Method, label: '⚠️ Props 限制', description: '为什么不能 Client → Server' },
    { id: 'server-actions' as Method, label: '2. Server Actions', description: '类型安全，适合表单和简单操作' },
    { id: 'api-routes' as Method, label: '3. API Routes', description: 'RESTful API，适合复杂场景' },
    { id: 'context' as Method, label: '4. Context API', description: 'Client Component 之间共享状态' },
    { id: 'url-params' as Method, label: '5. URL Search Params', description: '通过 URL 传递状态' },
  ];

  const advancedMethods = [
    { id: 'optimistic' as Method, label: '7. useOptimistic', description: '乐观更新，立即响应' },
    { id: 'streaming' as Method, label: '8. Streaming', description: '流式渲染，渐进加载' },
    { id: 'websocket' as Method, label: '9. WebSocket/SSE', description: '实时双向通信' },
    { id: 'state-management' as Method, label: '10. 状态管理库', description: 'Zustand/Redux 全局状态' },
    { id: 'zustand-server' as Method, label: '12. Zustand + Server', description: '状态管理与 Server Component' },
    { id: 'middleware' as Method, label: '11. Middleware', description: '请求拦截和处理' },
  ];

  const methods = [...basicMethods, ...advancedMethods];

  return (
    <div className="space-y-6">
      {/* 方法选择器 */}
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-4">
        <h2 className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
          选择通信方式
        </h2>
        <div className="mb-4">
          <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
            基础方式
          </span>
          <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded ml-2">
            高级方式
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {basicMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-3 rounded-lg text-left transition-colors ${
                selectedMethod === method.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              <div className="font-medium">{method.label}</div>
              <div className="text-xs mt-1 opacity-80">{method.description}</div>
            </button>
          ))}
          {advancedMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-3 rounded-lg text-left transition-colors border-2 ${
                selectedMethod === method.id
                  ? 'bg-purple-500 text-white border-purple-600'
                  : 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30'
              }`}
            >
              <div className="font-medium">{method.label}</div>
              <div className="text-xs mt-1 opacity-80">{method.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 演示内容 */}
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        {selectedMethod === 'props' && <Method1Props />}
        {selectedMethod === 'props-limitation' && <Method6PropsLimitation />}
        {selectedMethod === 'server-actions' && <Method2ServerActions />}
        {selectedMethod === 'api-routes' && <Method3APIRoutes />}
        {selectedMethod === 'context' && <Method4Context />}
        {selectedMethod === 'url-params' && <Method5URLParams />}
        {selectedMethod === 'optimistic' && <Method7Optimistic />}
        {selectedMethod === 'streaming' && <Method8Streaming />}
        {selectedMethod === 'websocket' && <Method9WebSocket />}
        {selectedMethod === 'state-management' && <Method10StateManagement />}
        {selectedMethod === 'zustand-server' && <Method12ZustandServer />}
        {selectedMethod === 'middleware' && <Method11Middleware />}
      </div>
    </div>
  );
}
