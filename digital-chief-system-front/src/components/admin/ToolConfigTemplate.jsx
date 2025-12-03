import React from 'react';

/**
 * 工具配置模板 - 简化版
 * 只提供基础容器，所有内容完全由工具自己定义
 * 
 * @param {Object} props
 * @param {Object} props.tool - 工具配置对象
 * @param {React.ReactNode} props.children - 工具特定的配置内容
 */
const ToolConfigTemplate = ({ tool, children }) => {
  return (
    <div className="space-y-6">
      {children}
    </div>
  );
};

export default ToolConfigTemplate;
