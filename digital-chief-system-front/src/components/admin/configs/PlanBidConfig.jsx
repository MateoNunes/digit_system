import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';
/**
 * 招标风险剖析 - 管理端配置
 */
const PlanBidConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'plan_bid');
  const [riskFactors, setRiskFactors] = useState([
    { id: 1, name: '工期风险', weight: 0.25, level: 'high' },
    { id: 2, name: '成本风险', weight: 0.30, level: 'high' },
    { id: 3, name: '技术风险', weight: 0.20, level: 'medium' },
    { id: 4, name: '合规风险', weight: 0.15, level: 'medium' },
    { id: 5, name: '市场风险', weight: 0.10, level: 'low' },
  ]);

  const handleRemoveRiskFactor = (id) => {
    setRiskFactors(riskFactors.filter(r => r.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 风险因素配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">风险因素配置</h3>

        <div className="space-y-4">
          {/* 风险因素列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 grid grid-cols-4 gap-4">
              <div>风险因素</div>
              <div>权重</div>
              <div>风险等级</div>
              <div className="text-right">操作</div>
            </div>
            {riskFactors.map(factor => (
              <div key={factor.id} className="px-4 py-3 border-b grid grid-cols-4 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="text-sm font-medium text-slate-700">{factor.name}</div>
                <div className="text-sm text-slate-600">{(factor.weight * 100).toFixed(0)}%</div>
                <div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    factor.level === 'high' ? 'bg-red-100 text-red-700' :
                    factor.level === 'medium' ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {factor.level === 'high' ? '高' : factor.level === 'medium' ? '中' : '低'}
                  </span>
                </div>
                <div className="text-right">
                  <button
                    onClick={() => handleRemoveRiskFactor(factor.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 添加风险因素 */}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
            <Plus size={16} /> 添加风险因素
          </button>
        </div>
      </div>

      {/* 风险评估模型 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">风险评估模型</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧：评估方法 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                评估方法
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>定量评估</option>
                <option>定性评估</option>
                <option>混合评估</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                风险容限 (%)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="15"
                min="0"
                max="100"
              />
            </div>
          </div>

          {/* 右侧：评分标准 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                高风险阈值
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="70"
                min="0"
                max="100"
              />
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                中风险阈值
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="40"
                min="0"
                max="100"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 风险应对策略 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">风险应对策略</h3>

        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-sm font-medium text-blue-900">规避策略</p>
                <p className="text-xs text-blue-700 mt-1">通过改变项目范围或方案来消除风险</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="text-orange-600 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-sm font-medium text-orange-900">缓解策略</p>
                <p className="text-xs text-orange-700 mt-1">采取措施降低风险发生的概率或影响</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="text-green-600 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-sm font-medium text-green-900">接受策略</p>
                <p className="text-xs text-green-700 mt-1">接受风险并制定应急预案</p>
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

export default PlanBidConfig;
