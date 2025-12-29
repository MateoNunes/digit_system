import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';

/**
 * 可研概算参考 - 工具页面
 * 路由: /tool/plan_feasibility
 * 
 * 这是一个对话型工具，通过iframe嵌入webapp-keyan应用
 */
const PlanFeasibilityPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'plan_feasibility');
  const { user } = useOutletContext(); // 获取当前用户信息
  // const iframeSrc = user ? `http://172.23.109.63:3003?user=${user.username}` : 'http://172.23.109.63:3003';//172.23.109.63
  const iframeSrc = user ? `http://localhost:3003?user=${user.username}` : 'http://172.23.109.63:3003';//172.23.109.63

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* iframe嵌入webapp-keyan应用 */}
        <iframe 
          src={iframeSrc}
          className="flex-1 w-full border-0"
          title="可研概算参考"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
        />
      </div>
    </ToolPageTemplate>
  );
};

export default PlanFeasibilityPage;


