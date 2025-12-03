'use client';

import { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, BrainCircuit } from 'lucide-react';

// 1. 解析逻辑：将原始字符串分离为 thought 和 content
export const parseThinkContent = (text: string) => {
  const regex = /\u{1F914}([\s\S]*?)(?:<\/think>|$)/u;
  const match = text.match(regex);
  if (match) {
    return {
      thought: match[1].trim(),
      content: text.replace(match[0], '').trim(),
      hasThought: true
    };
  }
  return { thought: '', content: text, hasThought: false };
};

// 2. UI 组件：思考过程折叠块
export const ThoughtBlock = ({ thought, isStreaming }: { thought: string; isStreaming: boolean }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [duration, setDuration] = useState('0.0s');

  useEffect(() => {
    if (isStreaming) return;
    // 这里的 duration 逻辑可以保留作为装饰，或者后续对接真实耗时
    setDuration((Math.random() * 5 + 1).toFixed(2) + 's');
  }, [isStreaming]);

  if (!thought) return null;

  return (
    <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50/50 overflow-hidden">
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 px-4 py-3 cursor-pointer hover:bg-gray-100/50 transition-colors select-none"
      >
        <div className={`p-1 rounded-md ${isStreaming ? 'bg-purple-100 text-purple-600 animate-pulse' : 'bg-gray-200 text-gray-500'}`}>
          <BrainCircuit size={16} />
        </div>
        <div className="flex flex-col text-xs leading-none gap-1">
          <span className="font-semibold text-gray-700">
            {isStreaming ? '深度思考中...' : '深度思考结束'}
          </span>
          <span className="text-gray-400 font-mono">
            Thinking Process
          </span>
        </div>
        <div className="ml-auto text-gray-400">
          {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </div>
      </div>
      {isExpanded && (
        <div className="px-4 pb-4 pt-0">
          <div className="pt-3 border-t border-gray-100 text-xs font-mono text-gray-600 whitespace-pre-wrap leading-relaxed">
            {thought}
            {isStreaming && <span className="inline-block w-1.5 h-3 ml-1 bg-purple-500 animate-pulse align-middle" />}
          </div>
        </div>
      )}
    </div>
  );
};