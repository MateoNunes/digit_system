
import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import DiffWindow from './components/DiffWindow';
import { ComparisonSession, DiffType, DiffResult, DiffLine, AIAnalysis } from './types';
import { summarizeContent, analyzeOverallImpact, analyzeDiffBlock } from './services/geminiService';
import { parseFileContent } from './services/fileParser';
import { Play, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [session, setSession] = useState<ComparisonSession>({
    fileA: null,
    fileB: null,
    contentA: '',
    contentB: '',
    summaryA: '',
    summaryB: '',
    overallAnalysis: '',
    diff: null,
    analysis: [],
    isAnalyzing: false,
  });
  
  const isQueueRunning = useRef(false);

  const handleFileSelect = async (type: 'A' | 'B', file: File) => {
    try {
      const content = await parseFileContent(file);
      setSession(prev => ({
        ...prev,
        [type === 'A' ? 'fileA' : 'fileB']: file,
        [type === 'A' ? 'contentA' : 'contentB']: content
      }));
    } catch (err) {
      console.error("Failed to parse file:", err);
      alert("解析文件失败，请重试。");
    }
  };

  /**
   * 将差异结果划分为多个分析块，提高分析效率
   */
  const startIncrementalAnalysis = async (contentA: string, contentB: string, diff: DiffResult) => {
    if (isQueueRunning.current) return;
    isQueueRunning.current = true;

    // 1. 获取基础总结和全局分析（较快）
    summarizeContent(contentA).then(res => setSession(p => ({ ...p, summaryA: res })));
    summarizeContent(contentB).then(res => setSession(p => ({ ...p, summaryB: res })));
    analyzeOverallImpact(contentA, contentB).then(res => setSession(p => ({ ...p, overallAnalysis: res })));

    // 2. 识别有差异的行块
    // 每 50 行作为一个上下文窗口进行分析
    const CHUNK_SIZE = 60;
    const linesA = contentA.split('\n');
    const linesB = contentB.split('\n');
    const maxLines = Math.max(linesA.length, linesB.length);
    
    for (let start = 0; start < maxLines; start += CHUNK_SIZE) {
      const end = Math.min(start + CHUNK_SIZE, maxLines);
      
      // 检查该范围内是否有实质性变更
      const chunkDiff = diff.leftLines.slice(start, end);
      const hasChanges = chunkDiff.some(l => l.type !== DiffType.EQUAL);

      if (hasChanges) {
        const contextA = linesA.slice(start, end).join('\n');
        const contextB = linesB.slice(start, end).join('\n');
        
        // 异步获取该块的语义分析
        analyzeDiffBlock(contextA, contextB).then((newAnalysis) => {
          if (newAnalysis && newAnalysis.length > 0) {
            setSession(prev => ({
              ...prev,
              analysis: [...prev.analysis, ...newAnalysis]
            }));
          }
        });
        
        // 稍微延迟一点发送下一个请求，避免速率限制
        await new Promise(r => setTimeout(r, 500));
      }
    }
    
    isQueueRunning.current = false;
    setSession(p => ({ ...p, isAnalyzing: false }));
  };

  const calculateDiff = useCallback(async () => {
    if (!session.contentA || !session.contentB) return;

    setSession(prev => ({ ...prev, isAnalyzing: true, analysis: [] }));

    const linesA = session.contentA.split('\n').map(l => l.trimEnd());
    const linesB = session.contentB.split('\n').map(l => l.trimEnd());
    
    const m = linesA.length;
    const n = linesB.length;
    const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
    
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (linesA[i - 1] === linesB[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
        else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }

    const leftLines: DiffLine[] = [];
    const rightLines: DiffLine[] = [];
    let i = m, j = n;
    let adds = 0, dels = 0;

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && linesA[i - 1] === linesB[j - 1]) {
        leftLines.unshift({ type: DiffType.EQUAL, content: linesA[i - 1] });
        rightLines.unshift({ type: DiffType.EQUAL, content: linesB[j - 1] });
        i--; j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        leftLines.unshift({ type: DiffType.EQUAL, content: '' });
        rightLines.unshift({ type: DiffType.ADDED, content: linesB[j - 1] });
        adds++; j--;
      } else {
        leftLines.unshift({ type: DiffType.REMOVED, content: linesA[i - 1] });
        rightLines.unshift({ type: DiffType.EQUAL, content: '' });
        dels++; i--;
      }
    }

    const diffResult = { leftLines, rightLines, summary: { additions: adds, deletions: dels, changes: 0 } };
    setSession(prev => ({ ...prev, diff: diffResult }));

    // 开始增量异步分析
    startIncrementalAnalysis(session.contentA, session.contentB, diffResult);
  }, [session.contentA, session.contentB]);

  const reset = () => {
    setSession({
      fileA: null, fileB: null, contentA: '', contentB: '',
      summaryA: '', summaryB: '', overallAnalysis: '',
      diff: null, analysis: [], isAnalyzing: false,
    });
    isQueueRunning.current = false;
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors">
      {/* <Header /> */}
      <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] mx-auto w-full min-h-0">
        {!session.diff ? (
          <div className="flex flex-col gap-8 py-12 max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-extrabold tracking-tighter sm:text-5xl dark:glow-cyan italic uppercase text-slate-800 dark:text-slate-100">
                <span className="text-cyan-600 dark:text-cyan-400"></span>专业资料比对
              </h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg leading-relaxed font-light">
                快速解析并对比文档资产，基于分段队列引擎提供 <span className="font-bold text-cyan-500">实时</span> 改动评价。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 p-2 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl dark:shadow-none">
              <FileUploader label="原始版本" file={session.fileA} onFileSelect={(f) => handleFileSelect('A', f)} onClear={() => setSession(p => ({ ...p, fileA: null, contentA: '' }))} />
              <FileUploader label="修订版本" file={session.fileB} onFileSelect={(f) => handleFileSelect('B', f)} onClear={() => setSession(p => ({ ...p, fileB: null, contentB: '' }))} />
            </div>

            <div className="flex justify-center">
              <button 
                onClick={calculateDiff}
                disabled={!session.contentA || !session.contentB || session.isAnalyzing}
                className={`group relative flex items-center gap-3 px-12 py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-sm transition-all
                  ${(!session.contentA || !session.contentB || session.isAnalyzing)
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    : 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 hover:shadow-2xl hover:scale-[1.02]'
                  }
                `}
              >
                {session.isAnalyzing ? <><div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" /> 计算对齐中...</> : <><Play className="w-5 h-5 fill-current" /> 开始智能对比</>}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4 animate-in fade-in duration-500 min-h-0">
            <div className="flex items-center justify-between px-2">
               <button onClick={reset} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-cyan-600 transition-all">
                  <RotateCcw className="w-4 h-4" /> 开启新对比
               </button>
               {session.isAnalyzing && (
                 <div className="text-[10px] font-mono text-cyan-500 flex items-center gap-2 bg-cyan-500/10 px-3 py-1.5 rounded-full animate-pulse">
                   语义分析队列执行中...
                 </div>
               )}
            </div>
            <div className="flex-1 min-h-0">
              <DiffWindow diff={session.diff} analysis={session.analysis} summaryA={session.summaryA} summaryB={session.summaryB} overallAnalysis={session.overallAnalysis} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
