import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { FileText, Plus, Trash2 } from 'lucide-react';
/**
 * 资料智能排版 - 管理端配置
 */
const DocFormatConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'doc_format');
  const [templates, setTemplates] = useState([
    { id: 1, name: '标准报告模板', format: 'docx', pages: 20 },
    { id: 2, name: '简洁版模板', format: 'docx', pages: 10 },
    { id: 3, name: 'PDF 导出模板', format: 'pdf', pages: 25 },
  ]);

  const handleRemoveTemplate = (id) => {
    setTemplates(templates.filter(t => t.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 排版模板管理 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FileText size={20} className="text-blue-600" />
          排版模板管理
        </h3>

        <div className="space-y-4">
          {/* 模板列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 grid grid-cols-4 gap-4">
              <div>模板名称</div>
              <div>格式</div>
              <div>页数</div>
              <div className="text-right">操作</div>
            </div>
            {templates.map(template => (
              <div key={template.id} className="px-4 py-3 border-b grid grid-cols-4 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="text-sm font-medium text-slate-700">{template.name}</div>
                <div className="text-sm text-slate-600">{template.format.toUpperCase()}</div>
                <div className="text-sm text-slate-600">{template.pages}</div>
                <div className="text-right">
                  <button
                    onClick={() => handleRemoveTemplate(template.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 添加模板 */}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
            <Plus size={16} /> 添加新模板
          </button>
        </div>
      </div>

      {/* 排版规则配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">排版规则配置</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧：字体设置 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                正文字体
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>宋体</option>
                <option>仿宋</option>
                <option>黑体</option>
                <option>Arial</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                正文字号 (磅)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="12"
                min="8"
                max="16"
              />
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                行距
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>单倍行距</option>
                <option>1.5 倍行距</option>
                <option>双倍行距</option>
              </select>
            </div>
          </div>

          {/* 右侧：页面设置 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                页面大小
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>A4</option>
                <option>A3</option>
                <option>Letter</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                页边距 (厘米)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="2.5"
                min="0.5"
                max="5"
                step="0.5"
              />
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                页面方向
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>纵向</option>
                <option>横向</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 内容处理选项 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">内容处理选项</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">自动生成目录</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">自动编号标题</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">自动生成页码</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">自动生成页眉页脚</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">保留原始格式</span>
          </label>
        </div>
      </div>

      {/* 导出格式配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">导出格式配置</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">Word (.docx)</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">PDF (.pdf)</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">Excel (.xlsx)</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">HTML (.html)</span>
          </label>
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

export default DocFormatConfig;
