import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ProjectTask, InputData, AppState } from './types';
import { calculateCPM } from './services/cpm';
import { generateScheduleFromInputs } from './services/geminiService';
import { NetworkGraph } from './components/NetworkGraph';
import { 
  ArrowPathIcon, 
  DocumentArrowUpIcon, 
  AdjustmentsHorizontalIcon, 
  BoltIcon, 
  DocumentTextIcon, 
  CheckCircleIcon,
  CloudArrowUpIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import * as XLSX from 'xlsx';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [inputs, setInputs] = useState<InputData>({ drawings: '', equipment: '', construction: '' });
  const [tasks, setTasks] = useState<ProjectTask[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  
  // File Upload State
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parseStatus, setParseStatus] = useState<{
    drawings: boolean;
    equipment: boolean;
    construction: boolean;
  }>({ drawings: false, equipment: false, construction: false });

  // Computed CPM results
  const cpmResult = useMemo(() => calculateCPM(tasks), [tasks]);

  const handleGenerate = async () => {
    if (!inputs.drawings && !inputs.equipment && !inputs.construction) {
      // Demo mode fallback
      setAppState(AppState.ANALYZING);
      const generatedTasks = await generateScheduleFromInputs(inputs.drawings, inputs.equipment, inputs.construction);
      setTasks(generatedTasks);
      setAppState(AppState.VISUALIZATION);
      return;
    }

    setAppState(AppState.ANALYZING);
    const generatedTasks = await generateScheduleFromInputs(inputs.drawings, inputs.equipment, inputs.construction);
    setTasks(generatedTasks);
    setAppState(AppState.VISUALIZATION);
  };

  const updateTaskDuration = (id: string, newDuration: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, duration: newDuration } : t));
  };

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId), [tasks, selectedTaskId]);

  const processFile = async (file: File) => {
    try {
      setFileName(file.name);
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const sheetNames = workbook.SheetNames;

      // Smart Sheet Matching
      const findSheet = (keywords: string[]) => 
        sheetNames.find(name => keywords.some(k => name.includes(k)));

      const drawSheetName = findSheet(['图纸', 'Drawing', 'Sheet1']) || sheetNames[0];
      const equipSheetName = findSheet(['设备', 'Equipment', 'Sheet2']) || sheetNames[1];
      const constSheetName = findSheet(['建安', '施工', 'Construction', 'Sheet3']) || sheetNames[2];

      const getSheetContent = (name: string | undefined) => {
        if (!name || !workbook.Sheets[name]) return "";
        return XLSX.utils.sheet_to_csv(workbook.Sheets[name]);
      };

      const drawContent = getSheetContent(drawSheetName);
      const equipContent = getSheetContent(equipSheetName);
      const constContent = getSheetContent(constSheetName);

      setInputs({
        drawings: drawContent,
        equipment: equipContent,
        construction: constContent
      });

      setParseStatus({
        drawings: !!drawContent,
        equipment: !!equipContent,
        construction: !!constContent
      });

    } catch (error) {
      console.error("Error parsing excel", error);
      alert("解析 Excel 文件失败，请确保文件格式正确");
      setFileName(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFileName(null);
    setInputs({ drawings: '', equipment: '', construction: '' });
    setParseStatus({ drawings: false, equipment: false, construction: false });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-500 selection:text-white transition-colors duration-500 pt-4">
      
      {/* <main className="p-6 h-screen overflow-hidden flex flex-col"> */}
      <main className="p-6 h-[calc(100vh-174px)] overflow-hidden flex flex-col">
        {/* State: Upload */}
        {appState === AppState.UPLOAD && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full animate-fade-in">
            <h2 className="text-3xl font-light mb-8 text-center leading-relaxed text-slate-800">
              上传项目<span className="text-primary-600 font-semibold">Excel总表</span><br/>
              <span className="text-lg text-slate-500">自动识别：图纸目录、设备清单、建安清单</span>
            </h2>

            {/* File Upload Area */}
            {!fileName ? (
              <div 
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group ${
                  isDragOver 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-slate-300 bg-white hover:border-primary-400 hover:shadow-lg hover:shadow-slate-200/50'
                }`}
              >
                <div className={`p-4 rounded-full mb-4 transition-colors ${isDragOver ? 'bg-primary-100' : 'bg-slate-50 group-hover:bg-primary-50'}`}>
                  <CloudArrowUpIcon className={`w-12 h-12 ${isDragOver ? 'text-primary-600' : 'text-slate-400 group-hover:text-primary-500'}`} />
                </div>
                <p className="text-lg font-medium text-slate-700">点击或拖拽上传 Excel 文件</p>
                <p className="text-sm text-slate-400 mt-2">支持 .xlsx, .xls 格式</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileSelect} 
                  accept=".xlsx, .xls" 
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="w-full bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-200/50 relative overflow-hidden">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                      <DocumentTextIcon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">{fileName}</h3>
                      <p className="text-xs text-green-600 font-medium">文件解析成功</p>
                    </div>
                  </div>
                  <button onClick={clearFile} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-red-500 transition-colors">
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className={`p-4 rounded-xl border ${parseStatus.drawings ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-200 opacity-50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {parseStatus.drawings ? <CheckCircleIcon className="w-5 h-5 text-blue-500"/> : <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>}
                      <span className="font-semibold text-slate-700 text-sm">图纸目录</span>
                    </div>
                    <div className="text-xs text-slate-500 ml-7">{parseStatus.drawings ? '已识别' : '未找到'}</div>
                  </div>
                  <div className={`p-4 rounded-xl border ${parseStatus.equipment ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-200 opacity-50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {parseStatus.equipment ? <CheckCircleIcon className="w-5 h-5 text-yellow-500"/> : <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>}
                      <span className="font-semibold text-slate-700 text-sm">设备清单</span>
                    </div>
                    <div className="text-xs text-slate-500 ml-7">{parseStatus.equipment ? '已识别' : '未找到'}</div>
                  </div>
                  <div className={`p-4 rounded-xl border ${parseStatus.construction ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200 opacity-50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {parseStatus.construction ? <CheckCircleIcon className="w-5 h-5 text-green-500"/> : <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>}
                      <span className="font-semibold text-slate-700 text-sm">建安清单</span>
                    </div>
                    <div className="text-xs text-slate-500 ml-7">{parseStatus.construction ? '已识别' : '未找到'}</div>
                  </div>
                </div>

                <button 
                  onClick={handleGenerate}
                  className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <BoltIcon className="w-5 h-5" />
                  开始生成网络图
                </button>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              {!fileName && (
                <button 
                  onClick={handleGenerate} 
                  className="text-sm text-slate-400 hover:text-primary-500 underline decoration-dotted underline-offset-4 transition-colors"
                >
                  没有文件？使用内置示例数据演示 &rarr;
                </button>
              )}
            </div>
          </div>
        )}

        {/* State: Analyzing */}
        {appState === AppState.ANALYZING && (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-primary-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
              <BoltIcon className="absolute inset-0 m-auto w-8 h-8 text-primary-500 animate-pulse" />
            </div>
            <h3 className="text-xl font-medium text-slate-700">AI 正在解析项目依赖关系...</h3>
            <p className="text-slate-500 mt-2">计算关键路径 / 优化工期逻辑</p>
          </div>
        )}

        {/* State: Visualization */}
        {appState === AppState.VISUALIZATION && (
          <div className="flex-1 grid grid-cols-12 gap-6 h-full min-h-0 pt-10">
            
            {/* Main Graph Area */}
            <div className="col-span-9 h-full flex flex-col gap-4">
               {/* Graph Container */}
               <div className="flex-1 min-h-0 border border-slate-200 rounded-2xl bg-white shadow-lg shadow-slate-200/50 overflow-hidden relative">
                  <NetworkGraph 
                    tasks={cpmResult.tasks} 
                    selectedTaskId={selectedTaskId}
                    onTaskSelect={setSelectedTaskId} 
                  />
                  {/* Overlay for quick info */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-xs p-3 rounded-lg border border-slate-200 shadow-lg text-slate-600 pointer-events-none">
                     <div className="flex justify-between gap-4"><span>节点总数:</span> <span className="font-bold text-slate-800">{tasks.length}</span></div>
                     <div className="flex justify-between gap-4"><span>连线总数:</span> <span className="font-bold text-slate-800">{tasks.reduce((acc, t) => acc + t.predecessors.length, 0)}</span></div>
                  </div>
               </div>
               
               {/* Timeline / Gantt Strip (Simplified representation) */}
               <div className="h-14 bg-white rounded-xl border border-slate-200 flex items-center px-4 relative overflow-hidden shadow-sm">
                  <div className="absolute left-0 top-0 bottom-0 bg-red-500/5 w-[100%]"></div> {/* Project Total width */}
                  <div className="z-10 text-xs font-mono text-slate-500 w-full flex justify-between">
                     <span>开始: 第 0 天</span>
                     <span>结束: 第 {cpmResult.projectDuration} 天</span>
                  </div>
                  {/* Progress bar visual */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 w-full opacity-70"></div>
               </div>
            </div>

            {/* Side Panel: Inspector */}
            <div className="col-span-3 h-full overflow-y-auto bg-white border border-slate-200 rounded-2xl p-5 shadow-xl shadow-slate-200/50">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2 border-b border-slate-100 pb-2">
                 <AdjustmentsHorizontalIcon className="w-4 h-4"/> 节点属性控制
              </h3>

              {selectedTask ? (
                <div className="space-y-6 animate-fade-in-up">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">任务名称</div>
                    <div className="text-lg font-bold text-slate-800 leading-snug">{selectedTask.name}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        {selectedTask.id}
                      </span>
                      {selectedTask.isCritical && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 border border-red-100">
                            关键路径
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                    <div>
                      <label className="text-xs text-slate-500 block mb-2 font-medium">工期 (天) - <span className="text-primary-600">交互调整</span></label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="range" 
                          min="1" 
                          max="100" 
                          value={selectedTask.duration} 
                          onChange={(e) => updateTaskDuration(selectedTask.id, parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                        />
                        <input
                          type="number"
                          value={selectedTask.duration}
                          onChange={(e) => updateTaskDuration(selectedTask.id, parseInt(e.target.value))}
                          className="w-16 bg-white border border-slate-200 rounded px-2 py-1 text-right text-sm font-semibold text-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                     <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <div className="text-xs text-slate-400 mb-1">最早开始</div>
                        <div className="text-base font-mono font-bold text-blue-600">第 {selectedTask.earlyStart} 天</div>
                     </div>
                     <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <div className="text-xs text-slate-400 mb-1">最晚结束</div>
                        <div className="text-base font-mono font-bold text-purple-600">第 {selectedTask.lateFinish} 天</div>
                     </div>
                     <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm col-span-2">
                        <div className="text-xs text-slate-400 mb-1">总时差 (Float)</div>
                        <div className={`text-lg font-mono font-bold ${selectedTask.slack === 0 ? 'text-red-500' : 'text-green-600'}`}>
                           {selectedTask.slack} 天
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                           {selectedTask.slack === 0 ? "延误将直接影响项目总工期" : "拥有一定的缓冲时间"}
                        </div>
                     </div>
                  </div>

                  <div>
                     <div className="text-xs text-slate-500 mb-2 font-medium">前置任务</div>
                     {selectedTask.predecessors.length === 0 ? (
                        <div className="text-sm text-slate-400 italic">无前置任务</div>
                     ) : (
                        <div className="flex flex-wrap gap-2">
                           {selectedTask.predecessors.map(pid => {
                              const pName = tasks.find(t => t.id === pid)?.name || pid;
                              return (
                                 <div key={pid} 
                                      onClick={() => setSelectedTaskId(pid)}
                                      className="px-2 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs cursor-pointer transition-colors text-slate-600 truncate max-w-full shadow-sm">
                                    {pName}
                                 </div>
                              )
                           })}
                        </div>
                     )}
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs text-slate-500 mb-1 font-medium">描述</div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedTask.description || "暂无详细描述"}
                    </p>
                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                   <ArrowPathIcon className="w-8 h-8 mb-2 opacity-30"/>
                   <p className="text-sm">点击节点查看详情</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}