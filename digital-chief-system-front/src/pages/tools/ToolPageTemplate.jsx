import React from 'react';
import { ChevronLeft, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * 通用工具页面模板组件
 * 
 * 支持多种工具类型：
 * - 对话型工具 (使用 ChatLayout)
 * - 表单型工具 (使用 FormLayout)
 * - 文件处理型工具 (使用 FileLayout)
 * - 自定义布局 (直接传递 children)
 * 
 * @param {Object} props
 * @param {Object} props.tool - 工具配置对象 (来自 AGENT_TOOLS)
 * @param {string} props.layout - 布局类型: 'chat' | 'form' | 'file' | 'custom'
 * @param {React.ReactNode} props.children - 工具特定的内容
 * @param {Object} props.layoutProps - 传递给布局组件的额外属性
 */
const ToolPageTemplate = ({ tool, layout = 'custom', children, layoutProps = {} }) => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden animate-in fade-in duration-300">
      {/* 头部 */}
      <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/user')}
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

      {/* 主内容区域 */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default ToolPageTemplate;
