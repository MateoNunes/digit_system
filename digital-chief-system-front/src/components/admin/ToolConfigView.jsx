import React from 'react';
import { UploadCloud, FileDigit, TableIcon, Sliders } from 'lucide-react';
const ToolConfigView = ({ tool }) => {
  // A. 图纸索引管理界面
  if (tool.adminConfigType === 'dwg_index') {
    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">图纸索引与元数据管理</h3>
              <p className="text-sm text-slate-500">管理 DWG/PDF 图纸的语义索引范围，配置 OCR 识别精度。</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 flex items-center gap-2">
              <UploadCloud size={16} /> 上传并索引新图纸
            </button>
          </div>
          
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

          <div className="border rounded-lg overflow-hidden">
             <div className="bg-slate-50 px-4 py-2 border-b text-xs font-bold text-slate-500 flex">
                <div className="w-1/2">图纸名称</div>
                <div className="w-1/4">项目归属</div>
                <div className="w-1/4 text-right">操作</div>
             </div>
             {[1,2,3].map(i => (
               <div key={i} className="px-4 py-3 border-b flex items-center hover:bg-slate-50 text-sm">
                 <div className="w-1/2 flex items-center gap-3">
                    <FileDigit className="text-blue-500" size={16} />
                    <span>2023_烧结_冷却系统_结构图_v{i}.dwg</span>
                 </div>
                 <div className="w-1/4 text-slate-500">鞍钢烧结厂改造项目</div>
                 <div className="w-1/4 text-right text-blue-600 cursor-pointer">重新索引</div>
               </div>
             ))}
          </div>
        </div>
      </div>
    );
  }

  // B. 可研概算/造价模型管理
  if (tool.adminConfigType === 'cost_model') {
    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-4">造价指标与概算模型配置</h3>
           
           <div className="flex gap-6">
             <div className="w-1/3 border rounded-lg p-4 bg-slate-50">
                <h4 className="font-bold text-sm text-slate-700 mb-3 flex items-center gap-2">
                  <TableIcon size={14} /> 基础指标库
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between p-2 bg-white rounded border border-slate-200 cursor-pointer hover:border-blue-400">
                    <span>钢材价格指数</span>
                    <span className="text-green-600 font-mono">Updated</span>
                  </li>
                  <li className="flex justify-between p-2 bg-white rounded border border-slate-200 cursor-pointer hover:border-blue-400">
                    <span>混凝土定额-辽宁</span>
                    <span className="text-slate-400 font-mono">v2.1</span>
                  </li>
                  <li className="flex justify-between p-2 bg-white rounded border border-slate-200 cursor-pointer hover:border-blue-400">
                    <span>人工费率标准</span>
                    <span className="text-slate-400 font-mono">2023Q4</span>
                  </li>
                </ul>
                <button className="w-full mt-4 py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-xs hover:bg-white">
                  + 导入新指标
                </button>
             </div>
             
             <div className="w-2/3 border rounded-lg p-4">
                <h4 className="font-bold text-sm text-slate-700 mb-3">模型参数微调 (GPT-4-Turbo)</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">不可预见费率默认值 (%)</label>
                    <input type="number" className="w-full border rounded p-2 text-sm" defaultValue="5.0" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">创新方案推荐权重 (0-1)</label>
                    <div className="flex items-center gap-2">
                       <input type="range" className="flex-1" />
                       <span className="text-sm font-mono">0.75</span>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 text-orange-700 text-xs rounded">
                     注意：调整模型参数会影响所有新生成的概算报告，请谨慎操作。
                  </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    );
  }

  // C. 通用默认配置
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center py-12">
       <Sliders className="w-12 h-12 text-slate-300 mb-4" />
       <h3 className="text-lg font-bold text-slate-700">智能体通用配置</h3>
       <p className="text-slate-500 max-w-md mt-2 mb-6">
         当前工具"{tool.title}"使用通用配置模板。您可以调整其基础系统提示词(System Prompt)或关联的知识库范围。
       </p>
       <div className="w-full max-w-lg text-left">
          <label className="text-xs font-bold text-slate-600 block mb-2 uppercase">System Prompt</label>
          <textarea 
            className="w-full h-32 border rounded-lg p-3 text-sm font-mono text-slate-600 bg-slate-50 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            defaultValue={`You are an expert assistant for ${tool.title}. \nYour goal is to help engineers with ${tool.description}. \nAlways maintain a professional tone.`}
          />
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">保存配置</button>
       </div>
    </div>
  );
};

export default ToolConfigView;
