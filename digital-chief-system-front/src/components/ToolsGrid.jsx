import React from 'react';
import { Layers, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ToolsGrid = ({ tools, activeCategory, onCategoryChange }) => {
  const navigate = useNavigate();

  const handleToolClick = (tool) => {
    navigate(`/tool/${tool.id}`);
  };
  const categories = ['全部', '项目策划', '进度管理', '资料汇总', '汇报输出', '图纸施工', '总结归档'];
  
  const filteredTools = activeCategory === '全部' 
    ? tools 
    : tools.filter(t => t.category === activeCategory);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 pb-10">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Layers className="text-blue-600" size={24} />
            专业智能体
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-slate-800 text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <div 
              key={tool.id}
              onClick={() => handleToolClick(tool)}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col h-full"
            >
              <div className={`absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity`}>
                <div className="bg-blue-50 text-blue-600 p-1.5 rounded-full">
                  <ChevronRight size={16} />
                </div>
              </div>
              
              <div className="mb-5 flex items-start justify-between">
                <div className={`p-3.5 rounded-2xl ${tool.color} transition-transform group-hover:scale-110 shadow-inner`}>
                  {tool.icon}
                </div>
              </div>
              
              <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                {tool.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4 flex-1">
                {tool.description}
              </p>
              
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs">
                 <span className="font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">{tool.category}</span>
                 <span className="text-blue-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    启动 <ChevronRight size={10} />
                 </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToolsGrid;
