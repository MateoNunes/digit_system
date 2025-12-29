import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
/**
 * 网络图生成器 - 工具页面
 * 路由: /tool/schedule_network
 */
const ScheduleNetworkPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'schedule_network');
  const { user } = useOutletContext(); // 获取当前用户信息
  // const iframeSrc = user ? `http://172.23.109.63:3004?user=${user.username}` : 'http://172.23.109.63:3004';//172.23.109.63
  const iframeSrc = user ? `http://localhost:3007?user=${user.username}` : 'http://localhost:3007';
  // return (
  //   <ToolPageTemplate tool={tool}>
  //     <div className="flex gap-4 flex-row-reverse">
  //       <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
  //         <span className="text-xs font-bold">我</span>
  //       </div>
  //       <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md max-w-[80%]">
  //         <p className="text-sm leading-relaxed">
  //           请根据项目的关键节点时间，为我生成一份网络计划图。
  //         </p>
  //       </div>
  //     </div>
  //   </ToolPageTemplate>
  // );
  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* iframe嵌入webapp-feasible应用 */}
        <iframe 
          src={iframeSrc}
          className="flex-1 w-full border-0"
          title="网络图生成"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
        />
      </div>
    </ToolPageTemplate>
  );
};

export default ScheduleNetworkPage;
