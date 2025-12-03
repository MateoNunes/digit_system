import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { Presentation, Plus, Trash2 } from 'lucide-react';
/**
 * 汇报材料生成 - 管理端配置
 */
const ReportGenConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'report_gen');
  const [themes, setThemes] = useState([
    { id: 1, name: '蓝色商务', color: '#3B82F6', slides: 20 },
    { id: 2, name: '绿色生态', color: '#10B981', slides: 18 },
    { id: 3, name: '红色活力', color: '#EF4444', slides: 22 },
    { id: 4, name: '紫色创意', color: '#8B5CF6', slides: 25 },
  ]);

  const handleRemoveTheme = (id) => {
    setThemes(themes.filter(t => t.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 演示主题管理 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Presentation size={20} className="text-blue-600" />
          演示主题管理
        </h3>

        <div className="space-y-4">
          {/* 主题列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 grid grid-cols-4 gap-4">
              <div>主题名称</div>
              <div>颜色</div>
              <div>默认幻灯片数</div>
              <div className="text-right">操作</div>
            </div>
            {themes.map(theme => (
              <div key={theme.id} className="px-4 py-3 border-b grid grid-cols-4 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="text-sm font-medium text-slate-700">{theme.name}</div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded border border-slate-300"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span className="text-xs text-slate-500">{theme.color}</span>
                </div>
                <div className="text-sm text-slate-600">{theme.slides}</div>
                <div className="text-right">
                  <button
                    onClick={() => handleRemoveTheme(theme.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 添加主题 */}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
            <Plus size={16} /> 添加新主题
          </button>
        </div>
      </div>

      {/* 幻灯片配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">幻灯片配置</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                默认幻灯片大小
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>16:9 (宽屏)</option>
                <option>4:3 (标准)</option>
                <option>16:10</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                字体大小 (磅)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="28"
                min="16"
                max="44"
              />
            </div>
          </div>

          {/* 右侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                默认字体
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>微软雅黑</option>
                <option>宋体</option>
                <option>黑体</option>
                <option>Arial</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                动画效果
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>启用</option>
                <option>禁用</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 内容模板 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">内容模板</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">标题页</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">目录页</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">内容页</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">总结页</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">备注页</span>
          </label>
        </div>
      </div>

      {/* 导出选项 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">导出选项</h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              导出格式
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">PowerPoint (.pptx)</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">PDF (.pdf)</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">ODP (.odp)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              PDF 导出质量
            </label>
            <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option>高质量 (文件较大)</option>
              <option>标准质量</option>
              <option>低质量 (文件较小)</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              压缩图片
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm">自动压缩图片以减小文件大小</span>
            </label>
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

export default ReportGenConfig;
