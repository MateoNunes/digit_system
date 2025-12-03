import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { Archive, Plus, Trash2 } from 'lucide-react';
/**
 * 项目总结归档 - 管理端配置
 */
const ProjectSummaryConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'project_summary');
  const [categories, setCategories] = useState([
    { id: 1, name: '项目基本信息', required: true },
    { id: 2, name: '设计成果', required: true },
    { id: 3, name: '施工过程', required: true },
    { id: 4, name: '质量管理', required: false },
    { id: 5, name: '安全管理', required: false },
    { id: 6, name: '成本管理', required: false },
  ]);

  const handleRemoveCategory = (id) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 归档分类管理 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Archive size={20} className="text-blue-600" />
          归档分类管理
        </h3>

        <div className="space-y-4">
          {/* 分类列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 grid grid-cols-3 gap-4">
              <div>分类名称</div>
              <div>必填</div>
              <div className="text-right">操作</div>
            </div>
            {categories.map(category => (
              <div key={category.id} className="px-4 py-3 border-b grid grid-cols-3 gap-4 items-center hover:bg-slate-50 transition-colors">
                <div className="text-sm font-medium text-slate-700">{category.name}</div>
                <div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    category.required ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {category.required ? '必填' : '可选'}
                  </span>
                </div>
                <div className="text-right">
                  <button
                    onClick={() => handleRemoveCategory(category.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 添加分类 */}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
            <Plus size={16} /> 添加新分类
          </button>
        </div>
      </div>

      {/* 归档内容配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">归档内容配置</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">项目总结报告</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">设计文件</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">施工图纸</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded" />
            <span className="text-sm font-medium text-slate-700">竣工资料</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">经验教训总结</span>
          </label>

          <label className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm font-medium text-slate-700">项目照片</span>
          </label>
        </div>
      </div>

      {/* 存储配置 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">存储配置</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* 左侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                存储位置
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>本地服务器</option>
                <option>云存储</option>
                <option>混合存储</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                保留期限 (年)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="10"
                min="1"
                max="50"
              />
            </div>
          </div>

          {/* 右侧 */}
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                最大文件大小 (GB)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                defaultValue="100"
                min="10"
                max="1000"
              />
            </div>

            <div>
              <label className="text-xs text-slate-600 block mb-2 font-medium">
                压缩方式
              </label>
              <select className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                <option>不压缩</option>
                <option>ZIP 压缩</option>
                <option>RAR 压缩</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 访问权限 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">访问权限</h3>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              查看权限
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">项目经理</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">设计人员</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">所有用户</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              编辑权限
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">项目经理</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">设计人员</span>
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

export default ProjectSummaryConfig;
