import React, { useState } from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
import { Search, FileText, Download } from 'lucide-react';

/**
 * 图纸语义检索 - 工具页面
 * 路由: /tool/dwg_search
 * 
 * 这是一个搜索型工具，用户可以输入关键词搜索图纸
 */
const DwgSearchPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'dwg_search');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // 模拟搜索延迟
    setTimeout(() => {
      setSearchResults([
        { id: 1, name: '冷却系统_主管线图.dwg', size: '2.4MB', date: '2024-01-15' },
        { id: 2, name: '冷却系统_支管线图.dwg', size: '1.8MB', date: '2024-01-15' },
        { id: 3, name: '冷却塔_结构图.dwg', size: '3.2MB', date: '2024-01-10' },
      ]);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* 搜索区域 */}
        <div className="p-8 bg-white border-b">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-slate-800 mb-4">图纸语义检索</h2>
            <p className="text-sm text-slate-600 mb-6">{tool.welcome}</p>
            
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="输入关键词，如：冷却系统、管线图等..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isSearching}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors font-medium"
              >
                {isSearching ? '搜索中...' : '搜索'}
              </button>
            </div>
          </div>
        </div>

        {/* 结果区域 */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto">
            {searchResults.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700 mb-4">
                  找到 {searchResults.length} 个结果
                </h3>
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-white p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <FileText className="text-blue-500 mt-1 shrink-0" size={20} />
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-800">{result.name}</h4>
                          <div className="flex gap-4 mt-1 text-xs text-slate-500">
                            <span>{result.size}</span>
                            <span>{result.date}</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : searchQuery ? (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">未找到相关图纸</p>
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">输入关键词开始搜索</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default DwgSearchPage;
