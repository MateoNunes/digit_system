import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import DashboardView from '../components/admin/DashboardView';
import UsersView from '../components/admin/UsersView';
import LogsView from '../components/admin/LogsView';
import KnowledgeView from '../components/admin/KnowledgeView';
import { TOOL_CONFIG_MAP } from '../components/admin/configs';
import { AGENT_TOOLS, GENERAL_AGENT } from '../constants/mockData.jsx';

const AdminDashboard = () => {
  const context = useOutletContext() || {};
  const { user, onSwitchToUser, onLogout } = context;
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // 辅助函数：获取当前工具配置
  const getToolConfig = () => {
    // 检查是否是工具配置页
    if (activeTab === `tool_${GENERAL_AGENT.id}`) {
      return { tool: GENERAL_AGENT, configComponent: TOOL_CONFIG_MAP[GENERAL_AGENT.id] };
    }

    const tool = AGENT_TOOLS.find(t => `tool_${t.id}` === activeTab);
    if (tool && TOOL_CONFIG_MAP[tool.id]) {
      return { tool, configComponent: TOOL_CONFIG_MAP[tool.id] };
    }

    return null;
  };

  const currentToolConfig = getToolConfig();
  const ConfigComponent = currentToolConfig?.configComponent;

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onSwitchToUser={onSwitchToUser}
        onLogout={onLogout}
        user={user}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
           <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
             {activeTab === 'dashboard' && '系统运行概览'}
             {activeTab === 'knowledge' && '企业知识库与图谱管理'}
             {activeTab === 'users' && '用户权限管理'}
             {activeTab === 'logs' && '全链路日志审计'}
             {currentToolConfig && (
                <>
                   <span className="text-slate-400 font-normal">智能体配置 /</span>
                   <span>{currentToolConfig.tool.title}</span>
                </>
             )}
           </h2>
           <div className="flex items-center gap-4">
             <span className="text-sm text-slate-500">Admin: {user.name}</span>
             <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
               A
             </div>
           </div>
        </header>

        <div className="p-8">
          {/* Dashboard Content */}
          {activeTab === 'dashboard' && <DashboardView />}

          {/* Users Page */}
          {activeTab === 'users' && <UsersView />}

          {/* Logs Page */}
          {activeTab === 'logs' && <LogsView />}

          {/* Tool Specific Configuration Pages */}
          {ConfigComponent && <ConfigComponent />}

          {/* Knowledge Base Management */}
          {activeTab === 'knowledge' && <KnowledgeView />}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
