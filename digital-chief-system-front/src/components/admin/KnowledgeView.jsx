import React from 'react';
import { PenTool, Search } from 'lucide-react';
const KnowledgeView = () => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
       <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center gap-2">
             <PenTool size={14}/> 上传新规范
          </button>
          <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-50">
             全量索引重建
          </button>
       </div>
       <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
          <input type="text" placeholder="搜索知识条目..." className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none" />
       </div>
    </div>
    <table className="w-full text-sm text-left">
      <thead className="bg-slate-50 text-slate-500 font-medium border-b">
        <tr>
          <th className="p-4">知识ID</th>
          <th className="p-4">标题/内容</th>
          <th className="p-4">类型</th>
          <th className="p-4">标签</th>
          <th className="p-4">最后更新</th>
          <th className="p-4">状态</th>
          <th className="p-4 text-right">操作</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {[1,2,3,4,5].map(i => (
          <tr key={i} className="hover:bg-slate-50/80">
            <td className="p-4 text-slate-400 font-mono">KB-2023-{100+i}</td>
            <td className="p-4 font-medium text-slate-700">《鞍钢烧结厂设计规范 V2.0》 - 第{i}章</td>
            <td className="p-4"><span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">PDF解析</span></td>
            <td className="p-4 text-slate-500">烧结, 环保, 工艺</td>
            <td className="p-4 text-slate-500">2023-10-2{i}</td>
            <td className="p-4"><span className="flex items-center gap-1 text-green-600 text-xs"><span className="w-2 h-2 bg-green-500 rounded-full"></span> 已索引</span></td>
            <td className="p-4 text-right">
              <button className="text-blue-600 hover:underline mr-3">编辑</button>
              <button className="text-red-500 hover:underline">删除</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default KnowledgeView;
