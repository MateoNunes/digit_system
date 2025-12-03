import React from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
/**
 * 项目总结归档 - 工具页面
 * 路由: /tool/project_summary
 */
const ProjectSummaryPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'project_summary');

  return (
    <ToolPageTemplate tool={tool}>
      <div className="flex gap-4 flex-row-reverse">
        <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
          <span className="text-xs font-bold">我</span>
        </div>
        <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md max-w-[80%]">
          <p className="text-sm leading-relaxed">
            请为我生成项目的总结报告并进行归档。
          </p>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default ProjectSummaryPage;
