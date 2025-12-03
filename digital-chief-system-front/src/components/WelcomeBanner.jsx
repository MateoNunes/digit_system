import React from 'react';
import { Bot, MessageSquare, Sparkles } from 'lucide-react';
const WelcomeBanner = ({ user, onStartChat }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-2xl p-8 text-white mb-10 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-overlay filter blur-[100px] opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-overlay filter blur-[80px] opacity-20 animate-blob animation-delay-2000"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="relative shrink-0">
          <div className="w-24 h-24 rounded-full bg-gradient-to-b from-blue-400 to-blue-600 p-1 shadow-[0_0_30px_rgba(59,130,246,0.5)]">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <Bot className="w-12 h-12 text-blue-200" />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full border-2 border-slate-900 font-bold">
            ONLINE
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-2">需要协助吗，{user.name}？</h2>
          <p className="text-blue-100 max-w-2xl text-lg font-light opacity-90 mb-6">
            我是您的数字总师助手。您可以向我询问规范、检索历史案例，或让我为您调度下方的专业工具。
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button 
              onClick={onStartChat}
              className="flex items-center gap-2 bg-white text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <MessageSquare size={20} />
              开始对话
            </button>
            <div className="flex items-center gap-2 text-blue-200 text-sm px-4 py-3 bg-white/5 rounded-xl border border-white/10">
               <Sparkles size={14} />
               <span>今日建议：尝试使用"网络图生成器"规划新项目进度</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
