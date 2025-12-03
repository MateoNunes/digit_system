import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { TableIcon, Plus, Trash2 } from 'lucide-react';
/**
 * 可研概算参考 - 管理端配置
 * 路由: /admin/tool/plan_feasibility
 */
const PlanFeasibilityConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'plan_feasibility');
  const [indicators, setIndicators] = useState([
    { id: 1, name: '钢材价格指数', version: 'Updated', status: 'active' },
    { id: 2, name: '混凝土定额-辽宁', version: 'v2.1', status: 'active' },
    { id: 3, name: '人工费率标准', version: '2023Q4', status: 'active' },
  ]);

  const handleRemoveIndicator = (id) => {
    setIndicators(indicators.filter(i => i.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 造价指标与概算模型配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">造价指标与概算模型配置</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧：基础指标库 */}
          <div className="border rounded-lg p-4 bg-slate-50">
            <h4 className="font-bold text-sm text-slate-700 mb-3 flex items-center gap-2">
              <TableIcon size={14} /> 基础指标库
            </h4>
            <div className="space-y-2 mb-4">
              {indicators.map(indicator => (
                <div
                  key={indicator.id}
                  className="flex justify-between items-center p-2 bg-white rounded border border-slate-200 hover:border-blue-400 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-700">{indicator.name}</p>
                    <p className="text-xs text-slate-500">{indicator.version}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveIndicator(indicator.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-xs hover:bg-white transition-colors flex items-center justify-center gap-1">
              <Plus size={14} /> 导入新指标
            </button>
          </div>

          {/* 右侧：模型参数微调 */}
          <div className="border rounded-lg p-4">
            <h4 className="font-bold text-sm text-slate-700 mb-3">模型参数微调</h4>
            <div className="space-y-4">
              {/* 不可预见费率 */}
              <div>
                <label className="text-xs text-slate-600 block mb-2 font-medium">
                  不可预见费率默认值 (%)
                </label>
                <input
                  type="number"
                  className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  defaultValue="5.0"
                  min="0"
                  max="100"
               step="0.1"
                />
              </div>

              {/* 创新方案推荐权重 */}
              <div>
                <label className="text-xs text-slate-600 block mb-2 font-medium">
                  创新方案推荐权重 (0-1)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    className="flex-1"
                    min="0"
                    max="1"
                    step="0.01"
                    defaultValue="0.75"
                  />
                  <span className="text-sm font-mono text-slate-600 w-12">0.75</span>
                </div>
              </div>

              {/* 概算精度等级 */}
              <div>
                <label className="text-xs text-slate-600 block mb-2 font-medium">
                  概算精度等级
                </label>
                <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>初步概算 (±20%)</option>
                  <option>方案概算 (±15%)</option>
                  <option>施工图概算 (±10%)</option>
                </select>
              </div>

              {/* 警告提示 */}
              <div className="p-3 bg-orange-50 text-orange-700 text-xs rounded border border-orange-200">
                ⚠️ 注意：调整模型参数会影响所有新生成的概算报告，请谨慎操作。
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolConfigTemplate>
  );
};

export default PlanFeasibilityConfig;
