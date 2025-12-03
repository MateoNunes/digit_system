import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { Grid3x3, Plus, Trash2 } from 'lucide-react';
/**
 * 网络图生成器 - 管理端配置
 */
const ScheduleNetworkConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'schedule_network');
  const [activityTypes, setActivityTypes] = useState([
    { id: 1, name: '设计阶段', color: '#3B82F6', duration: 30 },
    { id: 2, name: '采购阶段', color: '#8B5CF6', duration: 45 },
    { id: 3, name: '施工阶段', color: '#EC4899', duration: 120 },
    { id: 4, name: '调试阶段', color: '#F59E0B', duration: 15 },
  ]);

  const handleRemoveActivityType = (id) => {
    setActivityTypes(activityTypes.filter(a => a.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 活动类型配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Grid3x3 size={20} className="text-blue-600" />
          活动类型配置
        </h3>

        <div className="space-y-4">
          {/* 活动类型列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 grid grid-cols-4 gap-4">
              <div>活动类型</div>
              <div>颜色</div>
              <div>默认工期 (天)</div>
              <div className="text-right">操作</div>
            </div>
            {activityTypes.map(activity => (
              <div key={activity.id} className="px-4 py-3 border-b grid grid-cols-4 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="text-sm font-medium text-slate-700">{activity.name}</div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded border border-slate-300"
                    style={{ backgroundColor: activity.color }}
                  />
                  <span className="text-xs text-slate-500">{activity.color}</span>
                </div>
                <div className="text-sm text-slate-600">{activity.duration}</div>
                <div className="text-right">
                  <button
                    onClick={() => handleRemoveActivityType(activity.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 添加活动类型 */}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
            <Plus size={16} /> 添加活动类型
          </button>
        </div>
      </div>

      {/* 网络图生成参数 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">网络图生成参数</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                布局方式
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>从左到右</option>
                <option>从上到下</option>
                <option>自动布局</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                节点间距 (像素)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="100"
                min="50"
                max="300"
              />
            </div>
          </div>

          {/* 右侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                关键路径高亮
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">启用关键路径高亮</span>
              </label>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                显示浮动时间
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">显示总浮动时间和自由浮动时间</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 时间单位配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">时间单位配置</h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              默认时间单位
            </label>
            <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option>天</option>
              <option>周</option>
              <option>月</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              工作日设置
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">周一</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">周二</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">周三</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">周四</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">周五</span>
              </label>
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

export default ScheduleNetworkConfig;
