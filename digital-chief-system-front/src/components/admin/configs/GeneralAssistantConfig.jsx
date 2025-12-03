import React from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { GENERAL_AGENT } from '../../../constants/mockData.jsx';
import { Sliders, Database } from 'lucide-react';
/**
 * 通用 AI 助手 - 管理端配置
 * 路由: /admin/tool/general_assistant
 */
const GeneralAssistantConfig = () => {
  const tool = GENERAL_AGENT;

  return (
    <ToolConfigTemplate tool={tool}>
      {/* System Prompt 配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Sliders size={20} className="text-blue-600" />
          系统提示词配置
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-2 uppercase">
              System Prompt (系统提示词)
            </label>
            <textarea
              className="w-full h-40 border border-slate-300 rounded-lg p-3 text-sm font-mono text-slate-600 bg-slate-50 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
              defaultValue={`You are an expert AI assistant for engineering design and project management.

Your responsibilities:
1. Provide professional advice on engineering projects
2. Help with design analysis and optimization
3. Support project planning and management
4. Maintain a professional and accurate tone

Always:
- Verify information before providing recommendations
- Acknowledge limitations and uncertainties
- Suggest consulting with domain experts for critical decisions
- Provide clear, structured responses`}
            />
            <p className="text-xs text-slate-500 mt-2">
              💡 提示: 修改系统提示词会影响 AI 的行为和回复风格
            </p>
          </div>
        </div>
      </div>

      {/* 知识库关联 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Database size={20} className="text-blue-600" />
          知识库关联
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              搜索并添加知识库
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="搜索知识库..."
                className="flex-1 border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium">
                添加
              </button>
            </div>
          </div>

          {/* 已关联的知识库 */}
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              已关联的知识库
            </label>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors">
                <div>
                  <p className="text-sm font-medium text-slate-700">设计规范库</p>
                  <p className="text-xs text-slate-500">包含国家标准和行业规范</p>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm font-medium">移除</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors">
                <div>
                  <p className="text-sm font-medium text-slate-700">项目案例库</p>
                  <p className="text-xs text-slate-500">包含历史项目经验和最佳实践</p>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm font-medium">移除</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors">
                <div>
                  <p className="text-sm font-medium text-slate-700">技术文档库</p>
                  <p className="text-xs text-slate-500">包含技术指南和操作手册</p>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm font-medium">移除</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 模型参数 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">模型参数</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                温度 (Temperature)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  className="flex-1"
                  min="0"
                  max="2"
                  step="0.1"
                  defaultValue="0.7"
                />
                <span className="text-sm font-mono text-slate-600 w-10">0.7</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">越高越创意，越低越保守</p>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                最大令牌数 (Max Tokens)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="2000"
                min="100"
                max="4000"
              />
            </div>
          </div>

          {/* 右侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                Top P (核采样)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  className="flex-1"
                  min="0"
                  max="1"
                  step="0.05"
                  defaultValue="0.9"
                />
                <span className="text-sm font-mono text-slate-600 w-10">0.9</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">控制多样性</p>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                频率惩罚 (Frequency Penalty)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  className="flex-1"
                  min="0"
                  max="2"
                  step="0.1"
                  defaultValue="0.5"
                />
                <span className="text-sm font-mono text-slate-600 w-10">0.5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 保存按钮 */}
      <div className="flex gap-2">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium">
          保存配置
        </button>
        <button className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm hover:bg-slate-300 transition-colors font-medium">
          取消
        </button>
      </div>
    </ToolConfigTemplate>
  );
};

export default GeneralAssistantConfig;
