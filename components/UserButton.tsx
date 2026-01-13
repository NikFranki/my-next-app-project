'use client';

// 这是一个 Client Component 示例
// 注意：文件顶部必须有 'use client' 指令

import { useState } from 'react';

export default function UserButton() {
  const [count, setCount] = useState(0);
  
  return (
    <button 
      onClick={() => setCount(count + 1)}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      点击次数: {count}
    </button>
  );
}
