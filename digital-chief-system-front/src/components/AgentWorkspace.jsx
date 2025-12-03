import React from 'react';
import { ChevronLeft, Bot, History, PenTool, Send, Search } from 'lucide-react';
const AgentWorkspace = ({ tool, onClose }) => {
  if (!tool) return null;

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in duration-300">
      <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            <span className="text-sm font-medium">返回工作台</span>
          </button>
          <div className="h-6 w-px bg-slate-300"></div>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${tool.color}`}>{tool.icon}</div>
            <div>
              <h3 className="font-bold text-lg text-slate-800">{tool.title}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                AI 在线
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
              <History size={18}/>
           </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-50/50 p-8 overflow-y-auto space-y-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
            <Bot size={20} />
          </div>
          <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[80%]">
            <p className="text-slate-700 text-sm leading-relaxed">
              {tool.welcome || "您好，我是您的智能助手。"}
            </p>
          </div>
        </div>
        
        {tool.id === 'dwg_search' && (
          <>
             <div className="flex gap-4 flex-row-reverse">
              <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
                <span className="text-xs font-bold">我</span>
              </div>
              <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md max-w-[80%]">
                <p className="text-sm leading-relaxed">
                  请帮我检索关于"冷却系统"的施工图纸，并对比去年同类项目的技术参数差异。
                </p>
              </div>
            </div>

             <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 animate-pulse shadow-md">
                <Bot size={20} />
              </div>
              <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[80%] w-full">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <Search size={14} />
                  <span>正在"数字大脑"中检索...</span>
                </div>
                <div className="space-y-2">
                   <div className="h-2 bg-slate-100 rounded-full w-full overflow-hidden">
                     <div className="h-full bg-blue-500 w-2/3 animate-[shimmer_2s_infinite]"></div>
                   </div>
                   <div className="h-2 bg-slate-100 rounded-full w-3/4 overflow-hidden">
                     <div className="h-full bg-blue-400 w-1/2 animate-[shimmer_2s_infinite_0.5s]"></div>
                   </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 top-3 text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
             <PenTool size={20} />
          </div>
          <input 
            type="text" 
            placeholder="在此输入指令，或粘贴文件、图片..." 
            className="w-full pl-12 pr-14 py-4 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-2xl outline-none text-slate-700 transition-all shadow-inner"
          />
          <button className="absolute right-3 top-2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 active:scale-95">
            <Send size={20} />
          </button>
        </div>
        <div className="text-center mt-2 text-xs text-slate-400">
          AI 生成内容仅供参考，关键设计请务必进行人工复核
        </div>
      </div>
    </div>
  );
};

export default AgentWorkspace;
