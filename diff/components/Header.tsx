
import React, { useEffect, useState } from 'react';
import { Box, Activity, Sun, Moon } from 'lucide-react';

const Header: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/50 rounded flex items-center justify-center">
          <Box className="text-cyan-600 dark:text-cyan-400 w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 uppercase italic">
            Omni<span className="text-cyan-600 dark:text-cyan-400">Diff</span> <span className="text-xs bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 px-1 ml-1 rounded not-italic">AI</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">智能语义文档对比系统</p>
        </div>
      </div>

      <nav className="flex items-center gap-4">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-xs text-slate-500 dark:text-slate-400 font-mono">
          <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
          系统在线
        </div>
      </nav>
    </header>
  );
};

export default Header;
