
import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import { DiffResult, AIAnalysis, DiffType, DiffLine } from '../types';
import { 
  AlertTriangle, Info, ShieldAlert, Zap, FileSearch, 
  ChevronDown, ChevronUp, Layers, CheckCircle, 
  XCircle, Lightbulb, X, PlusCircle, MinusCircle, 
  RefreshCcw, MoveVertical 
} from 'lucide-react';

interface DiffWindowProps {
  diff: DiffResult;
  analysis: AIAnalysis[];
  summaryA: string;
  summaryB: string;
  overallAnalysis: string;
}

const CONTEXT_LINES = 3;

const DiffWindow: React.FC<DiffWindowProps> = ({ diff, analysis, summaryA, summaryB, overallAnalysis }) => {
  const [showSummary, setShowSummary] = useState(true);
  const [selectedChange, setSelectedChange] = useState<AIAnalysis | null>(null);

  // Identify segments of the diff that contain changes
  const diffChunks = useMemo(() => {
    const chunks: { start: number; end: number; isChange: boolean }[] = [];
    const totalLines = diff.leftLines.length;
    if (totalLines === 0) return [];

    const changedIndices = new Set<number>();
    for (let i = 0; i < totalLines; i++) {
      if (diff.leftLines[i].type !== DiffType.EQUAL || diff.rightLines[i].type !== DiffType.EQUAL) {
        // Mark the index and surrounding context
        for (let j = Math.max(0, i - CONTEXT_LINES); j <= Math.min(totalLines - 1, i + CONTEXT_LINES); j++) {
          changedIndices.add(j);
        }
      }
    }

    if (changedIndices.size === 0) {
      return [{ start: 0, end: totalLines - 1, isChange: false }];
    }

    let currentChunk: { start: number; end: number; isChange: boolean } | null = null;

    for (let i = 0; i < totalLines; i++) {
      const isVisible = changedIndices.has(i);
      
      if (!currentChunk) {
        currentChunk = { start: i, end: i, isChange: isVisible };
      } else if (currentChunk.isChange === isVisible) {
        currentChunk.end = i;
      } else {
        chunks.push(currentChunk);
        currentChunk = { start: i, end: i, isChange: isVisible };
      }
    }
    if (currentChunk) chunks.push(currentChunk);

    return chunks;
  }, [diff]);

  const renderLine = (line: DiffLine, index: number, side: 'left' | 'right') => {
    let bgColor = 'hover:bg-slate-100 dark:hover:bg-slate-800/30';
    let textColor = 'text-slate-600 dark:text-slate-400';
    let prefix = ' ';

    if (line.type === DiffType.ADDED) {
      bgColor = 'bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30';
      textColor = 'text-emerald-700 dark:text-emerald-400';
      prefix = '+';
    } else if (line.type === DiffType.REMOVED) {
      bgColor = 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30';
      textColor = 'text-red-700 dark:text-red-400';
      prefix = '-';
    }

    // Empty content usually happens on the opposite side of a change
    const isPlaceholder = line.content === '' && line.type === DiffType.EQUAL;

    return (
      <div key={`${side}-${index}`} className={`flex w-full group ${bgColor} transition-colors border-l-2 ${line.type === DiffType.ADDED ? 'border-emerald-500' : line.type === DiffType.REMOVED ? 'border-red-500' : 'border-transparent'}`}>
        <span className="w-10 flex-shrink-0 text-right pr-3 text-[10px] font-mono text-slate-400 dark:text-slate-600 select-none py-1 border-r border-slate-200 dark:border-slate-800/50">
          {!isPlaceholder ? index + 1 : ''}
        </span>
        <span className="w-6 flex-shrink-0 text-center text-xs font-mono text-slate-400 dark:text-slate-600 select-none py-1">
          {prefix}
        </span>
        <pre className={`flex-1 px-4 py-1 text-xs font-mono whitespace-pre-wrap break-all ${textColor} ${isPlaceholder ? 'opacity-20' : ''}`}>
          {line.content || (isPlaceholder ? ' ' : ' ')}
        </pre>
      </div>
    );
  };

  const getImpactStyle = (impact: string) => {
    switch(impact) {
      case 'High': return 'text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/50 bg-red-50 dark:bg-red-500/10';
      case 'Medium': return 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/10';
      default: return 'text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/50 bg-cyan-50 dark:bg-cyan-500/10';
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'Security': return <ShieldAlert className="w-4 h-4" />;
      case 'Logic': return <Zap className="w-4 h-4" />;
      case 'Style': return <Info className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full gap-4 overflow-hidden relative">
      
      {/* 顶部显著统计区域 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in slide-in-from-top-4 duration-500">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 shadow-sm group hover:border-emerald-500/50 transition-all">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mb-1">新增内容行</p>
            <p className="text-3xl font-black text-emerald-500 mono leading-none">+{diff.summary.additions}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 shadow-sm group hover:border-red-500/50 transition-all">
          <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
            <MinusCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mb-1">移除内容行</p>
            <p className="text-3xl font-black text-red-500 mono leading-none">-{diff.summary.deletions}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 shadow-sm group hover:border-cyan-500/50 transition-all">
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500">
            <RefreshCcw className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mb-1">语义变更点</p>
            <p className="text-3xl font-black text-cyan-500 mono leading-none">{analysis.length}</p>
          </div>
        </div>
      </div>

      {/* 全局影响分析栏 */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-4 flex gap-4 items-start shadow-sm">
        <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-600 shrink-0">
          <Layers className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">全局变更影响评价</h3>
            <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">Smart Diff Mode Active</span>
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic markdown-compact">
            {overallAnalysis ? (
              <ReactMarkdown>{overallAnalysis}</ReactMarkdown>
            ) : (
              "正在生成全局评估..."
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 gap-4 overflow-hidden">
        <div className="flex-1 flex flex-col bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden min-h-0 shadow-sm dark:shadow-none">
          {/* 文档内容头部 */}
          <div className="flex bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 p-2 gap-2">
              <div className="flex-1 flex items-center justify-between px-3 text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500" /> 原始内容</div>
                <button onClick={() => setShowSummary(!showSummary)} className="hover:text-cyan-600 transition-colors">
                  {showSummary ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>
              <div className="flex-1 flex items-center justify-between px-3 text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500" /> 更新内容</div>
                <span className="invisible"><ChevronDown className="w-3 h-3" /></span>
              </div>
          </div>
          
          {/* 可折叠总结区 */}
          {showSummary && (
            <div className="flex bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800/50 animate-in slide-in-from-top duration-300">
              <div className="flex-1 p-3 border-r border-slate-200 dark:border-slate-800">
                <p className="text-[10px] font-bold text-slate-400 mb-1">原始文档概要</p>
                <div className="text-xs text-slate-500 dark:text-slate-400 markdown-compact max-h-24 overflow-y-auto">
                  {summaryA ? <ReactMarkdown>{summaryA}</ReactMarkdown> : "总结提取中..."}
                </div>
              </div>
              <div className="flex-1 p-3">
                <p className="text-[10px] font-bold text-slate-400 mb-1">更新文档概要</p>
                <div className="text-xs text-slate-500 dark:text-slate-400 markdown-compact max-h-24 overflow-y-auto">
                  {summaryB ? <ReactMarkdown>{summaryB}</ReactMarkdown> : "总结提取中..."}
                </div>
              </div>
            </div>
          )}
          
          <div className="flex-1 overflow-auto flex flex-col scroll-smooth">
            {diffChunks.map((chunk, chunkIdx) => {
              if (!chunk.isChange) {
                const count = chunk.end - chunk.start + 1;
                return (
                  <div key={`skipped-${chunkIdx}`} className="flex items-center justify-center py-4 bg-slate-50/50 dark:bg-slate-950/20 border-y border-slate-100 dark:border-slate-800/50 group">
                    <div className="flex items-center gap-3 px-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-sm">
                      <MoveVertical className="w-3 h-3 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        {count} 行内容无变更 • 已折叠
                      </span>
                    </div>
                  </div>
                );
              }

              // Render the actual visible segment
              const lines = [];
              for (let i = chunk.start; i <= chunk.end; i++) {
                lines.push(i);
              }

              return (
                <div key={`segment-${chunkIdx}`} className="flex border-b border-slate-100 dark:border-slate-800/30">
                  <div className="flex-1 border-r border-slate-200 dark:border-slate-800 min-w-0">
                    {lines.map(i => renderLine(diff.leftLines[i], i, 'left'))}
                  </div>
                  <div className="flex-1 min-w-0">
                    {lines.map(i => renderLine(diff.rightLines[i], i, 'right'))}
                  </div>
                </div>
              );
            })}
            
            {diffChunks.length === 0 && (
              <div className="flex flex-col items-center justify-center flex-1 py-20 text-slate-400">
                <CheckCircle className="w-12 h-12 text-emerald-500/20 mb-4" />
                <p className="text-sm font-medium">未发现实质性文本差异</p>
                <p className="text-xs mt-1">文档内容完全一致</p>
              </div>
            ) }
          </div>
        </div>

        {/* 侧边分析栏 */}
        <div className="w-full lg:w-96 flex flex-col gap-4 min-h-0">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col flex-1 overflow-hidden shadow-sm dark:shadow-none">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-cyan-600" /> 变更语义分析
              </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {analysis.length > 0 ? analysis.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setSelectedChange(item)}
                  className="group p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-cyan-500/50 transition-all cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 bg-white dark:bg-slate-900 rounded text-cyan-600 dark:text-cyan-400 border border-slate-200 dark:border-slate-800">
                        {getCategoryIcon(item.category)}
                      </span>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${getImpactStyle(item.impact)}`}>
                        {item.impact} 影响
                      </span>
                    </div>
                  </div>
                  
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">{item.description}</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">{item.category} 类型</span>
                    <button className="text-[10px] text-cyan-600 dark:text-cyan-400 hover:underline uppercase font-bold">查看评价详情</button>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 animate-[scan_2s_linear_infinite]" />
                </div>
              )) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 italic py-12">
                  <div className="w-10 h-10 border-2 border-slate-200 dark:border-slate-800 rounded-full border-t-cyan-500 animate-spin mb-4" />
                  <p className="text-xs font-mono">深度语义分析中...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 变更详情 Modal */}
      {selectedChange && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-600">
                  {getCategoryIcon(selectedChange.category)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{selectedChange.title}</h3>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getImpactStyle(selectedChange.impact)}`}>
                    {selectedChange.impact} 影响级别
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedChange(null)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 text-emerald-600 mb-2 font-bold text-sm">
                  <CheckCircle className="w-4 h-4" /> 变更好处 (Benefits)
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-6 border-l-2 border-emerald-500/30 markdown-compact">
                  <ReactMarkdown>{selectedChange.benefits}</ReactMarkdown>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-red-500 mb-2 font-bold text-sm">
                  <XCircle className="w-4 h-4" /> 潜在坏处 (Drawbacks)
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-6 border-l-2 border-red-500/30 markdown-compact">
                  <ReactMarkdown>{selectedChange.drawbacks}</ReactMarkdown>
                </div>
              </div>

              <div className="bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-2 font-bold text-sm">
                  <Lightbulb className="w-4 h-4" /> 修改建议 (Suggestions)
                </div>
                <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed markdown-compact">
                  <ReactMarkdown>{selectedChange.suggestions}</ReactMarkdown>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center">
              <button onClick={() => setSelectedChange(null)} className="text-xs font-bold text-slate-500 hover:text-cyan-600 uppercase tracking-widest">
                返回分析列表
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiffWindow;
