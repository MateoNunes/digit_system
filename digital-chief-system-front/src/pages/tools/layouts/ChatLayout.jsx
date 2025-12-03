import React, { useState } from 'react';
import { Bot, PenTool, Send } from 'lucide-react';
/**
 * 对话型工具布局
 * 用于需要与 AI 进行对话交互的工具
 * 
 * @param {Object} props
 * @param {Object} props.tool - 工具配置对象
 * @param {React.ReactNode} props.welcomeContent - 欢迎内容（可选）
 * @param {Function} props.onSendMessage - 发送消息的回调函数
 * @param {Array} props.messages - 消息列表
 */
const ChatLayout = ({ 
  tool, 
  welcomeContent, 
  onSendMessage, 
  messages = [],
  placeholder = "在此输入指令，或粘贴文件、图片..."
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage?.(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* 消息区域 */}
      <div className="flex-1 bg-slate-50/50 p-8 overflow-y-auto space-y-8">
        {/* 欢迎消息 */}
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
            <Bot size={20} />
          </div>
          <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[80%]">
            <p className="text-slate-700 text-sm leading-relaxed">
              {welcomeContent || tool.welcome || "您好，我是您的智能助手。"}
            </p>
          </div>
        </div>

        {/* 消息历史 */}
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-md ${
              msg.type === 'user' ? 'bg-slate-300' : 'bg-blue-600'
            }`}>
              <span className={msg.type === 'user' ? 'text-xs font-bold text-slate-600' : ''}>
                {msg.type === 'user' ? '我' : <Bot size={20} />}
              </span>
            </div>
            <div className={`p-5 rounded-2xl shadow-sm max-w-[80%] ${
              msg.type === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white border border-slate-100 rounded-tl-none'
            }`}>
              <p className="text-sm leading-relaxed">
                {msg.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 输入框 */}
      <div className="p-6 bg-white border-t border-slate-100 shrink-0">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 top-3 text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
             <PenTool size={20} />
          </div>
          <input 
            type="text" 
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="w-full pl-12 pr-14 py-4 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-2xl outline-none text-slate-700 transition-all shadow-inner"
          />
          <button 
            onClick={handleSend}
            className="absolute right-3 top-2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 active:scale-95"
          >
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

export default ChatLayout;
