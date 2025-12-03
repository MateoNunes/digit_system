import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { UploadCloud, FileDigit, RefreshCw } from 'lucide-react';
/**
 * 图纸语义检索 - 管理端配置
 * 路由: /admin/tool/dwg_search
 */
const DwgSearchConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'dwg_search');
  const [drawings, setDrawings] = useState([
    { id: 1, name: '2023_烧结_冷却系统_结构图_v1.dwg', project: '鞍钢烧结厂改造项目', status: 'indexed' },
    { id: 2, name: '2023_烧结_冷却系统_结构图_v2.dwg', project: '鞍钢烧结厂改造项目', status: 'indexed' },
    { id: 3, name: '2023_烧结_冷却系统_结构图_v3.dwg', project: '鞍钢烧结厂改造项目', status: 'indexed' },
  ]);

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 图纸索引与元数据管理 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800">图纸索引与元数据管理</h3>
            <p className="text-sm text-slate-500">管理 DWG/PDF 图纸的语义索引范围，配置 OCR 识别精度。</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 flex items-center gap-2 transition-colors">
            <UploadCloud size={16} /> 上传并索引新图纸
          </button>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-slate-400 text-xs mb-1">已索引图纸 (张)</div>
            <div className="text-2xl font-bold text-slate-800">45,231</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-slate-400 text-xs mb-1">待处理队列</div>
            <div className="text-2xl font-bold text-orange-600">12</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-slate-400 text-xs mb-1">语义标签覆盖率</div>
            <div className="text-2xl font-bold text-green-600">98.5%</div>
          </div>
        </div>

        {/* 图纸列表 */}
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 flex">
            <div className="w-1/2">图纸名称</div>
            <div className="w-1/4">项目归属</div>
            <div className="w-1/4 text-right">操作</div>
          </div>
          {drawings.map(drawing => (
            <div key={drawing.id} className="px-4 py-3 border-b flex items-center hover:bg-slate-50 text-sm transition-colors">
              <div className="w-1/2 flex items-center gap-3">
                <FileDigit className="text-blue-500" size={16} />
                <span>{drawing.name}</span>
              </div>
              <div className="w-1/4 text-slate-500">{drawing.project}</div>
              <div className="w-1/4 text-right">
                <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1 ml-auto">
                  <RefreshCw size={14} />
                  重新索引
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* OCR 识别配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">OCR 识别配置</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧：识别精度 */}
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              OCR 识别精度等级
            </label>
            <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option>高精度 (处理时间较长)</option>
              <option>标准精度 (推荐)</option>
              <option>快速模式 (精度较低)</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">影响图纸文字识别的准确度</p>
          </div>

          {/* 右侧：语言设置 */}
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              识别语言
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">简体中文</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">英文</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">日文</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 索引策略 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">索引策略</h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              自动索引间隔 (小时)
            </label>
            <input
              type="number"
              className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              defaultValue="24"
              min="1"
              max="168"
            />
          </div>

          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              最大并发索引任务数
            </label>
            <input
              type="number"
              className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              defaultValue="5"
              min="1"
              max="20"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium">
              保存配置
            </button>
            <button className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm hover:bg-slate-300 transition-colors font-medium">
              取消
            </button>
          </div>
        </div>
      </div>
    </ToolConfigTemplate>
  );
};

export default DwgSearchConfig;
