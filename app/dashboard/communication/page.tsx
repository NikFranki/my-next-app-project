// 通信机制演示页面
import { Suspense } from "react";
import CommunicationExamples from "@/components/CommunicationExamples";

export default function CommunicationPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-4">
        Server & Client Component 通信机制
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">
        演示各种通信方式的优劣和适用场景
      </p>
      
      <Suspense fallback={<div>加载中...</div>}>
        <CommunicationExamples />
      </Suspense>
    </div>
  );
}
