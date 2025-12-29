import React from 'react';
import { AnalysisResult } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';

interface Props {
  data: AnalysisResult;
}

const AnalysisDashboard: React.FC<Props> = ({ data }) => {
  const getRiskLabel = (level: string) => {
    switch(level) {
      case 'Low': return '低风险';
      case 'Medium': return '中等风险';
      case 'High': return '高风险';
      default: return level;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Executive Summary */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-indigo-500">
        <h3 className="text-sm uppercase tracking-wider text-indigo-600 font-bold mb-2">执行摘要</h3>
        <p className="text-slate-700 leading-relaxed text-lg text-justify">{data.summary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Innovation Directions */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-xl font-medium text-slate-800 mb-6 border-b border-slate-200 pb-2">创新信号</h3>
          <div className="space-y-4">
            {data.innovations.map((item, idx) => (
              <div key={idx} className="group relative pl-4 border-l-2 border-slate-200 hover:border-indigo-500 transition-colors duration-300">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold text-slate-800">{item.title}</h4>
                  <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">影响力: {item.impactScore}</span>
                </div>
                <p className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Potential Chart */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <h3 className="text-xl font-medium text-slate-800 mb-6 border-b border-slate-200 pb-2">技术适应性矩阵</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.techAnalysis}>
                <PolarGrid stroke="#cbd5e1" />
                <PolarAngleAxis dataKey="technology" tick={{ fill: '#475569', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="适应性"
                  dataKey="adaptability"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="#8b5cf6"
                  fillOpacity={0.4}
                />
                <Radar
                  name="潜力"
                  dataKey="marketPotential"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="#3b82f6"
                  fillOpacity={0.4}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#334155' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-violet-500/50 border border-violet-500"></span> 适应性
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500/50 border border-blue-500"></span> 潜力
            </div>
          </div>
        </div>
      </div>

      {/* Classic vs Frontier */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-medium text-slate-800 mb-6 border-b border-slate-200 pb-2">范式对比：经典 vs 前沿</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-500 border-b border-slate-200 text-sm uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold w-1/4">维度</th>
                <th className="py-3 px-4 font-semibold w-1/3">经典路径</th>
                <th className="py-3 px-4 font-semibold text-indigo-600 w-1/3">前沿路径</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.comparisons.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-4 text-slate-700 font-medium">{row.aspect}</td>
                  <td className="py-4 px-4 text-slate-500 text-sm">{row.classicApproach}</td>
                  <td className="py-4 px-4 text-slate-800 text-sm bg-indigo-50/50 rounded-lg my-1">{row.frontierApproach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

       {/* Detailed Tech Analysis Cards */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.techAnalysis.map((tech, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-xl border-t-4 border-t-slate-200 hover:border-t-emerald-500 transition-all duration-300">
             <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-lg text-slate-800">{tech.technology}</h4>
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  tech.riskLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                  tech.riskLevel === 'Medium' ? 'bg-amber-100 text-amber-700' :
                  'bg-rose-100 text-rose-700'
                }`}>
                  {getRiskLabel(tech.riskLevel)}
                </span>
             </div>
             <p className="text-sm text-slate-600 mb-4 h-24 overflow-y-auto custom-scrollbar leading-relaxed">{tech.reasoning}</p>
             <div className="space-y-3">
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>适应性</span>
                  <span>{tech.adaptability}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-violet-500" style={{ width: `${tech.adaptability}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-medium mt-1">
                  <span>市场潜力</span>
                  <span>{tech.marketPotential}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${tech.marketPotential}%` }}></div>
                </div>
             </div>
          </div>
        ))}
       </div>
    </div>
  );
};

export default AnalysisDashboard;
