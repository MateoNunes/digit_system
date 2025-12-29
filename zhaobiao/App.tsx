import React, { useState, useEffect, useRef } from 'react';
import { analyzeDelegatedContent, createChatSession } from './services/geminiService';
import { parseFile } from './services/fileService';
import AnalysisDashboard from './components/AnalysisDashboard';
import ChatInterface from './components/ChatInterface';
import { AppState, AnalysisResult, ChatSession } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [content, setContent] = useState('');
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initial effects
  }, []);

  const handleAnalyze = async () => {
    if (!content.trim()) return;

    setState(AppState.ANALYZING);
    try {
      // 1. Perform structured analysis
      const result = await analyzeDelegatedContent(content);
      setAnalysisData(result);

      // 2. Initialize chat session with context
      const chat = createChatSession(`原始内容: ${content}\n\n分析摘要: ${result.summary}`);
      setChatSession(chat);

      setState(AppState.DASHBOARD);
    } catch (error) {
      console.error(error);
      setState(AppState.ERROR);
    }
  };

  const reset = () => {
    setState(AppState.IDLE);
    setAnalysisData(null);
    setContent('');
    setChatSession(null);
  };

  // File Upload Handlers
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = async (file: File) => {
    try {
      const text = await parseFile(file);
      setContent(text);
    } catch (err: any) {
      alert(err.message || '文件解析错误');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col bg-slate-50">
      {/* Background Decor - Light Theme */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-indigo-100/60 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px]"></div>
      </div>

      {/* Header */}
      {/* <header className="px-8 py-6 flex justify-between items-center border-b border-slate-200 bg-white/50 backdrop-blur-sm fixed w-full top-0 z-50 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">招标文档剖析</h1>
        </div>
        {state === AppState.DASHBOARD && (
          <button onClick={reset} className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm hover:shadow">
            开始新分析
          </button>
        )}
      </header> */}

      {/* Main Content Area */}
      <main className="flex-1 pt-24 h-[calc(100vh-6rem)] relative">
        
        {/* State: IDLE / Input */}
        {state === AppState.IDLE && (
          <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center max-w-4xl animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extralight text-center text-slate-800 mb-6 leading-tight">
              剖析您的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold">招标文档</span>
            </h2>
            <p className="text-slate-500 text-center mb-10 max-w-2xl text-lg">
              上传项目简报、研发课题或战略文档。AI 将为您深度剖析创新方向、对比方案范式并评估技术潜力。
            </p>

            <div 
              className={`w-full glass-panel rounded-2xl p-2 flex flex-col gap-4 relative group transition-all duration-300 ${isDragOver ? 'ring-4 ring-indigo-100 scale-[1.01]' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
            >
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="在此粘贴文本内容，或拖拽 Word/Txt 文件到此处..."
                className="w-full h-48 bg-slate-50/50 rounded-xl p-6 text-slate-700 placeholder-slate-400 focus:outline-none focus:bg-white transition-colors resize-none text-lg custom-scrollbar border border-transparent focus:border-indigo-100"
              />
              
              <div className="flex justify-between items-center px-4 pb-2">
                 <div className="flex items-center gap-3">
                   <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors py-2 px-3 rounded-lg hover:bg-slate-100"
                   >
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                     上传文件 (.docx, .txt)
                   </button>
                   <input 
                     type="file" 
                     ref={fileInputRef} 
                     onChange={handleFileSelect} 
                     accept=".txt,.docx,.md" 
                     className="hidden" 
                   />
                   <span className="text-xs text-slate-400">{content.length > 0 ? `${content.length} 字符` : ''}</span>
                 </div>

                <button
                  onClick={handleAnalyze}
                  disabled={!content.trim()}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transform active:scale-95"
                >
                  开始剖析
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8 text-center w-full max-w-3xl">
              <div>
                <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mx-auto mb-3 text-indigo-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-slate-600 font-medium">创新方向挖掘</h3>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mx-auto mb-3 text-cyan-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                </div>
                <h3 className="text-slate-600 font-medium">前沿范式对比</h3>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mx-auto mb-3 text-violet-500">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                </div>
                <h3 className="text-slate-600 font-medium">技术潜力评估</h3>
              </div>
            </div>
          </div>
        )}

        {/* State: LOADING */}
        {state === AppState.ANALYZING && (
          <div className="h-full flex flex-col justify-center items-center">
             <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-indigo-600 rounded-full animate-spin"></div>
             </div>
             <h2 className="text-2xl font-light text-slate-800 mb-2">正在解构内容</h2>
             <p className="text-slate-500 animate-pulse">AI 正在提取关键战略要素...</p>
          </div>
        )}

        {/* State: DASHBOARD */}
        {state === AppState.DASHBOARD && analysisData && (
          <div className="flex h-full animate-fade-in relative">
             {/* Left: Dashboard */}
             <div className={`flex-1 overflow-y-auto px-6 md:px-12 pb-12 transition-all duration-500 custom-scrollbar ${showChat ? 'mr-[400px]' : ''}`}>
               <div className="max-w-5xl mx-auto pt-6">
                 <AnalysisDashboard data={analysisData} />
               </div>
             </div>

             {/* Right: Chat Panel (Toggleable/Fixed) */}
             <div 
               className={`fixed top-20 bottom-0 right-0 w-[400px] shadow-2xl transform transition-transform duration-500 ease-in-out z-40 ${
                 showChat ? 'translate-x-0' : 'translate-x-full'
               }`}
             >
               <ChatInterface chatSession={chatSession} />
               
               {/* Toggle Handle */}
               <button 
                onClick={() => setShowChat(!showChat)}
                className="absolute left-[-40px] top-6 w-10 h-10 bg-indigo-600 rounded-l-lg flex items-center justify-center text-white shadow-lg hover:bg-indigo-500 transition-colors border-r border-indigo-500"
               >
                 <svg className={`w-6 h-6 transition-transform duration-300 ${showChat ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                 </svg>
               </button>
             </div>

             {/* Hint when chat is closed */}
             {!showChat && (
                <button 
                  onClick={() => setShowChat(true)}
                  className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-4 shadow-xl shadow-indigo-500/30 transition-all z-30 animate-bounce"
                >
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                </button>
             )}
          </div>
        )}

        {/* State: ERROR */}
        {state === AppState.ERROR && (
          <div className="h-full flex flex-col justify-center items-center text-center px-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mb-6 text-rose-500">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">分析失败</h2>
            <p className="text-slate-500 mb-6">无法处理您的请求，请检查网络连接或稍后重试。</p>
            <button onClick={reset} className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors shadow-lg">
              重试
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
