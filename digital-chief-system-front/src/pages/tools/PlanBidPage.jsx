import React from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
/**
 * 招标风险剖析 - 工具页面
 * 路由: /tool/plan_bid
 */
const PlanBidPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'plan_bid');

  return (
    <ToolPageTemplate tool={tool}>
      <div className="flex gap-4 flex-row-reverse">
        <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
          <span className="text-xs font-bold">我</span>
        </div>
        <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md max-w-[80%]">
          <p className="text-sm leading-relaxed">
            请分析这份招标文件的关键条款，并识别潜在的风险点。
          </p>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default PlanBidPage;
