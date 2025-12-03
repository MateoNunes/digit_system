import React from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
/**
 * 汇报材料生成 - 工具页面
 * 路由: /tool/report_gen
 */
const ReportGenPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'report_gen');

  return (
    <ToolPageTemplate tool={tool}>
      <div className="flex gap-4 flex-row-reverse">
        <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
          <span className="text-xs font-bold">我</span>
        </div>
        <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md max-w-[80%]">
          <p className="text-sm leading-relaxed">
            请根据项目数据为我生成一份汇报PPT。
          </p>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default ReportGenPage;
