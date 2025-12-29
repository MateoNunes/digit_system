import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';

/**
 * 招标文件剖析 - 工具页面
 * 路由: /tool/biddoc-tool
 * 
 * 这是一个文件分析型工具，通过iframe嵌入webapp-biddoc应用
 */
const BiddocToolPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'biddoc-tool');
  const { user } = useOutletContext(); // 获取当前用户信息
  const iframeSrc = user ? `http://localhost:3005?user=${user.username}` : 'http://localhost:3005';

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* iframe嵌入webapp-biddoc应用 */}
        <iframe 
          src={iframeSrc}
          className="flex-1 w-full border-0"
          title="招标文件剖析"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
        />
      </div>
    </ToolPageTemplate>
  );
};

export default BiddocToolPage;