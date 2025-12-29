import React from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { GENERAL_AGENT } from '../../constants/mockData.jsx';

/**
 * 通用 AI 助手 - 工具页面
 * 路由: /tool/general_assistant
 * 
 * 这是一个对话型工具，用户可以与 AI 进行自由对话
 */
import { useOutletContext } from 'react-router-dom';

const GeneralAssistantPage = () => {
  const tool = GENERAL_AGENT;
  const { user } = useOutletContext();
  const username = user?.username || '';

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full w-full bg-slate-50/50">
        <iframe
          src={`http://localhost:3002?user=${encodeURIComponent(username)}`}  //这里修改了！！！！！ 3000 还是 3002 172.23.109.63
          // src={`http://172.23.109.63:3002?user=${encodeURIComponent(username)}`}
          className="w-full h-full border-none"
          title="General Assistant"
        />        
      </div>
    </ToolPageTemplate>
  );
};

export default GeneralAssistantPage;

// import React, { useState, useEffect, useMemo } from 'react';
// import { ChevronRight, ChevronDown, Sparkles, BrainCircuit } from 'lucide-react';

// // --- 1. 模拟 LLM 返回的流式数据 ---
// const FULL_RESPONSE = ` <think>
// 正在分析用户请求...
// 检测到关键词："Dify", "前端", "隐藏标签"。
// 用户意图：希望在前端实现类似 Dify 的思维链折叠效果。

// 1. 解析阶段：需要识别 <think> 和 </think> 标签。
// 2. UI设计：需要一个可折叠的 Accordion 组件。
// 3. 样式：通常使用灰色背景区分思考过程。

// 准备生成 React 代码示例...
// </think>
// ## 实现方案

// 你可以使用 React 和 Tailwind CSS 来轻松实现这个功能。
// 核心在于对文本流的正则解析。

// 只要将 <think> 标签内的内容提取出来单独渲染即可。
// `;

// // --- 2. 核心解析函数 ---
// // 将原始字符串解析为对象
// const parseThinkContent = (text) => {
//   // 正则解释：
//   // <think>      匹配开始标签
//   // ([\s\S]*?)   捕获中间所有内容 (非贪婪)
//   // (?:<\/think>|$) 匹配结束标签 OR 字符串结束 (适配流式传输未闭合的情况)
//   const regex = /<think>([\s\S]*?)(?:<\/think>|$)/;
//   const match = text.match(regex);

//   if (match) {
//     return {
//       thought: match[1].trim(), // 思考过程
//       // 将思考过程部分（包括标签）从原文中移除，剩下的就是正式回复
//       content: text.replace(match[0], '').trim(), 
//       hasThought: true
//     };
//   }

//   return {
//     thought: '',
//     content: text,
//     hasThought: false
//   };
// };

// // --- 3. 思考过程组件 (模仿 Dify) ---
// const ThoughtBlock = ({ thought, isStreaming }) => {
//   const [isExpanded, setIsExpanded] = useState(true); 
//   const [duration, setDuration] = useState('0.0s');

//   // 模拟一个计时器（仅作装饰）
//   useEffect(() => {
//     if(isStreaming) return;
//     setDuration((Math.random() * 5 + 1).toFixed(2) + 's');
//   }, [isStreaming]);

//   if (!thought) return null;

//   return (
//     <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50/50 overflow-hidden">
//       {/* 头部点击区域 */}
//       <div 
//         onClick={() => setIsExpanded(!isExpanded)}
//         className="flex items-center gap-2 px-4 py-3 cursor-pointer hover:bg-gray-100/50 transition-colors select-none"
//       >
//         {/* 图标与状态 */}
//         <div className={`p-1 rounded-md ${isStreaming ? 'bg-purple-100 text-purple-600 animate-pulse' : 'bg-gray-200 text-gray-500'}`}>
//            <BrainCircuit size={16} />
//         </div>
        
//         <div className="flex flex-col text-xs leading-none gap-1">
//           <span className="font-semibold text-gray-700">
//             {isStreaming ? '深度思考中...' : '深度思考结束'}
//           </span>
//           <span className="text-gray-400 font-mono">
//              Thinking Process &bull; {duration}
//           </span>
//         </div>

//         {/* 折叠箭头 */}
//         <div className="ml-auto text-gray-400">
//           {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
//         </div>
//       </div>

//       {/* 思考内容区域 */}
//       {isExpanded && (
//         <div className="px-4 pb-4 pt-0">
//           <div className="pt-3 border-t border-gray-100 text-xs font-mono text-gray-600 whitespace-pre-wrap leading-relaxed">
//             {thought}
//             {isStreaming && <span className="inline-block w-1.5 h-3 ml-1 bg-purple-500 animate-pulse align-middle" />}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // --- 4. 主组件 ---
// export default function DifyCloneDemo() {
//   const [streamedText, setStreamedText] = useState('');
//   const [isStreaming, setIsStreaming] = useState(false);

//   // 模拟打字机效果
//   const startSimulation = () => {
//     setStreamedText('');
//     setIsStreaming(true);
//     let index = 0;
    
//     const interval = setInterval(() => {
//       if (index < FULL_RESPONSE.length) {
//         setStreamedText((prev) => prev + FULL_RESPONSE.charAt(index));
//         index++;
//       } else {
//         clearInterval(interval);
//         setIsStreaming(false);
//       }
//     }, 30); // 打字速度
//   };

//   // 实时解析内容
//   const { thought, content, hasThought } = useMemo(() => parseThinkContent(streamedText), [streamedText]);

//   return (
//     <div className="min-h-screen bg-white p-8 flex flex-col items-center font-sans">
      
//       <div className="max-w-2xl w-full space-y-6">
//         {/* 控制栏 */}
//         <div className="flex justify-between items-center border-b pb-4">
//           <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//             <Sparkles className="text-blue-500 fill-blue-500" size={20}/> 
//             Dify Style Parser (JSX)
//           </h1>
//           <button 
//             onClick={startSimulation}
//             disabled={isStreaming}
//             className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors disabled:opacity-50"
//           >
//             {isStreaming ? '生成中...' : '开始模拟生成'}
//           </button>
//         </div>

//         {/* 消息气泡 */}
//         <div className="flex gap-4">
//           <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
//              <span className="text-xs font-bold text-blue-600">AI</span>
//           </div>
          
//           <div className="flex-1">
//             {/* 1. 渲染思考过程 */}
//             {hasThought && (
//               <ThoughtBlock thought={thought} isStreaming={isStreaming && !content} />
//             )}

//             {/* 2. 渲染正式回复 */}
//             <div className="prose prose-slate prose-sm max-w-none text-gray-800 leading-7 whitespace-pre-wrap">
//               {content}
//               {isStreaming && content && <span className="inline-block w-2 h-4 bg-gray-400 animate-pulse ml-1 align-text-bottom"/>}
//             </div>
            
//             {!streamedText && !isStreaming && (
//                <p className="text-gray-400 italic text-sm">点击右上角按钮开始模拟...</p>
//             )}
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// }
