'use client';

// 方法 9: WebSocket / Server-Sent Events - 实时双向通信
// 用于实时数据推送和双向通信

import { useState, useEffect, useRef } from 'react';

export default function Method9WebSocket() {
  const [messages, setMessages] = useState<string[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [input, setInput] = useState('');
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // 注意：实际项目中应该使用环境变量配置 WebSocket URL
    // const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';
    
    // 这里只是演示，实际需要后端 WebSocket 服务器
    // const ws = new WebSocket(wsUrl);
    
    // 模拟连接
    const simulateConnection = () => {
      setIsConnected(true);
      setMessages(prev => [...prev, '✅ 已连接到 WebSocket 服务器']);
    };

    // 模拟接收消息
    const simulateMessage = () => {
      setTimeout(() => {
        setMessages(prev => [...prev, `📨 服务器消息: ${new Date().toLocaleTimeString()}`]);
      }, 2000);
    };

    simulateConnection();
    simulateMessage();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      // 实际项目中：wsRef.current?.send(input);
      setMessages(prev => [...prev, `👤 你: ${input}`]);
      setInput('');
      
      // 模拟服务器响应
      setTimeout(() => {
        setMessages(prev => [...prev, `🤖 服务器: 收到消息 "${input}"`]);
      }, 500);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
        方法 9: WebSocket / Server-Sent Events（实时通信）
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">工作原理</h4>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            WebSocket 提供全双工通信，Server-Sent Events (SSE) 提供服务器到客户端的单向推送。
            用于实时聊天、通知、数据同步等场景。
          </p>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <h4 className="font-medium text-black dark:text-zinc-50 mb-2">示例代码</h4>
          <pre className="text-xs bg-zinc-900 text-zinc-100 p-3 rounded overflow-x-auto">
{`// Client Component
'use client';
import { useEffect, useState } from 'react';

export default function Component() {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);
  
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:3001');
    wsRef.current = ws;
    
    ws.onopen = () => {
      console.log('已连接');
    };
    
    ws.onmessage = (event) => {
      setMessages(prev => [...prev, event.data]);
    };
    
    return () => ws.close();
  }, []);
  
  const sendMessage = (msg) => {
    wsRef.current?.send(msg);
  };
  
  return <div>{/* UI */}</div>;
}

// Server-Sent Events (SSE) 示例
// app/api/events/route.ts
export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      setInterval(() => {
        controller.enqueue(
          encoder.encode(\`data: \${JSON.stringify({ time: Date.now() })}\\n\\n\`)
        );
      }, 1000);
    }
  });
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
    },
  });
}`}
          </pre>
        </div>

        <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded">
          <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">✅ 优点</h4>
          <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
            <li>• 实时双向通信</li>
            <li>• 低延迟</li>
            <li>• 服务器主动推送</li>
            <li>• 适合实时应用（聊天、游戏、监控）</li>
            <li>• 减少轮询开销</li>
          </ul>
        </div>

        <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
          <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">❌ 缺点</h4>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
            <li>• 需要 WebSocket 服务器</li>
            <li>• 连接管理复杂</li>
            <li>• 需要处理重连逻辑</li>
            <li>• 服务器资源消耗较大</li>
            <li>• 防火墙/代理可能阻止</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">💡 适用场景</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• 实时聊天应用</li>
            <li>• 在线协作工具</li>
            <li>• 实时数据监控</li>
            <li>• 游戏应用</li>
            <li>• 通知推送</li>
          </ul>
        </div>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              {isConnected ? '已连接' : '未连接'}
            </span>
          </div>
          
          <div className="h-48 overflow-y-auto p-3 bg-zinc-900 text-zinc-100 rounded text-sm space-y-1">
            {messages.map((msg, idx) => (
              <div key={idx}>{msg}</div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="输入消息..."
              className="flex-1 px-3 py-2 border rounded bg-white dark:bg-zinc-900"
            />
            <button
              onClick={sendMessage}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              发送
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
