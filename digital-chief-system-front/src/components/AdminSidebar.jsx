import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Database, 
  ShieldCheck, 
  Settings, 
  LogOut,
  ChevronDown
} from 'lucide-react';
import { AGENT_TOOLS } from '../constants/mockData.jsx';
const AdminSidebar = ({ activeTab, onTabChange, onSwitchToUser, onLogout, user }) => {
  const SidebarItem = ({ id, icon, label, isSubItem = false }) => (
    <button 
      onClick={() => onTabChange(id)}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg mb-1 transition-all ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      } ${isSubItem ? 'pl-10 text-sm' : ''}`}
    >
      {icon}
      <span className="font-medium truncate">{label}</span>
    </button>
  );

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0 overflow-y-auto scrollbar-hide">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800 shrink-0 sticky top-0 bg-slate-900 z-10">
         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Settings className="text-white w-5 h-5" />
          </div>
         <div>
           <h1 className="font-bold text-lg">管理控制台</h1>
           <p className="text-xs text-slate-500">Admin Panel</p>
         </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-4">系统管理</div>
        <SidebarItem id="dashboard" icon={<LayoutDashboard size={18}/>} label="运行概览" />
        <SidebarItem id="users" icon={<Users size={18}/>} label="用户与权限" />
        <SidebarItem id="logs" icon={<ShieldCheck size={18}/>} label="日志审计" />
        
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-4 mt-6">AI 核心</div>
        <SidebarItem id="knowledge" icon={<Database size={18}/>} label="知识库维护" />
        
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-4 mt-6">智能体配置</div>
        {AGENT_TOOLS.map(tool => (
          <SidebarItem 
            key={tool.id} 
            id={`tool_${tool.id}`} 
            icon={tool.icon}
            label={tool.title}
            isSubItem={false}
          />
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 sticky bottom-0 bg-slate-900 space-y-2">
        {/* 用户信息 */}
        <div className="px-4 py-2 bg-slate-800/50 rounded-lg mb-2">
          <p className="text-xs text-slate-400">当前用户</p>
          <p className="text-sm font-medium text-white">{user?.name}</p>
        </div>

        {/* 返回用户视图 */}
        <button 
          onClick={onSwitchToUser}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-full px-4 py-2 rounded-lg hover:bg-slate-800"
        >
          <ChevronDown size={16} />
          返回用户视图
        </button>

        {/* 退出登录 */}
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors w-full px-4 py-2 rounded-lg hover:bg-red-900/20"
        >
          <LogOut size={16} />
          退出登录
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
