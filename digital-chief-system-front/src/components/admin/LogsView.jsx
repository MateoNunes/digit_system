import React from 'react';
import { Download } from 'lucide-react';
import { MOCK_LOGS } from '../../constants/mockData.jsx';
const LogsView = () => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
       <div className="flex gap-2">
          <div className="px-3 py-2 bg-slate-100 rounded-lg text-sm text-slate-600 font-mono">2023-10-27</div>
          <button className="px-3 py-2 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-50 flex items-center gap-2">
             <Download size={14}/> 导出日志
          </button>
       </div>
       <div className="flex items-center gap-2">
         <span className="text-xs text-slate-400">实时日志流:</span>
         <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
       </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium border-b">
          <tr>
            <th className="p-4 w-24">时间</th>
            <th className="p-4 w-32">操作人</th>
            <th className="p-4">操作行为</th>
            <th className="p-4">涉及资源</th>
            <th className="p-4 w-32">IP来源</th>
            <th className="p-4 w-24 text-right">状态</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {MOCK_LOGS.map(log => (
            <tr key={log.id} className="hover:bg-slate-50/50 font-mono text-xs">
              <td className="p-4 text-slate-500">{log.time}</td>
              <td className="p-4 font-sans font-medium text-slate-700">{log.user}</td>
              <td className="p-4 font-sans text-blue-700">{log.action}</td>
              <td className="p-4 text-slate-500 truncate max-w-xs">{log.resource}</td>
              <td className="p-4 text-slate-400">{log.ip}</td>
              <td className="p-4 text-right">
                <span className={`px-2 py-0.5 rounded ${log.status === 'success' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                  {log.status === 'success' ? '成功' : '警告'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default LogsView;
