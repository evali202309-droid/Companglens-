
import React, { useState } from 'react';
import { Search, Zap, TrendingUp, DollarSign, Layers, Target, AlertTriangle, FileText, ChevronRight, BarChart3, Info } from 'lucide-react';
import { CompanyAnalysis } from './types';
import { RECENT_REPORTS } from './constants';
import { analyzeCompany } from './services/geminiService';
import AnalysisCard from './components/AnalysisCard';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState<CompanyAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeCompany(query);
      setData(result);
    } catch (err: any) {
      setError(err.message || '分析过程中出现错误');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              CompanyLens <span className="text-amber-500 font-light ml-1">智研汇</span>
            </span>
          </div>
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="搜索公司，深度剖析本质..."
                className="w-full bg-slate-900 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </form>
          <div className="flex items-center gap-4">
            <button className="text-xs font-medium text-slate-400 hover:text-white transition-colors">登录</button>
            <button className="px-4 py-1.5 bg-amber-500 text-slate-950 text-xs font-bold rounded hover:bg-amber-400 transition-all">
              专业版 (PRO)
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        {/* Hero Section */}
        {!data && !isAnalyzing && (
          <div className="text-center py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              聚焦企业本质<br />洞察结构逻辑
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              CompanyLens 利用下一代 AI 为投资者提供冷峻、客观的结构化公司分析，
              识别隐藏在表象下的“认知缝隙”。
            </p>
            <form onSubmit={handleSearch} className="max-w-xl mx-auto relative flex gap-3">
              <input
                type="text"
                placeholder="输入公司名称 (如：英伟达, 美团, 特斯拉)"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="bg-amber-500 text-slate-950 px-8 py-4 rounded-lg font-bold hover:bg-amber-400 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Zap className="w-5 h-5 fill-current" />
                生成 AI 分析
              </button>
            </form>

            {/* Recent Reports Section */}
            <div className="mt-24 text-left">
              <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> 最新投研报告
                </h2>
                <a href="#" className="text-xs text-amber-500 hover:underline flex items-center">
                  查看全部 <ChevronRight className="w-3 h-3" />
                </a>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {RECENT_REPORTS.map((report) => (
                  <div key={report.id} className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer group">
                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-2">{report.category}</div>
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-amber-400 transition-colors leading-snug">
                      {report.title}
                    </h3>
                    <p className="text-sm text-slate-400 font-light mb-4 line-clamp-2">
                      {report.summary}
                    </p>
                    <div className="text-[10px] text-slate-500">{report.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isAnalyzing && (
          <div className="py-20 flex flex-col items-center justify-center animate-pulse">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-bold text-white mb-2">正在深度扫描 {query}</h2>
            <p className="text-slate-400 font-light">正在提取财务模型、行业壁垒与认知缝隙...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-bold">分析失败</span>
            </div>
            <p className="text-sm">{error}</p>
            <button 
              onClick={() => setError(null)} 
              className="mt-4 text-xs underline decoration-dotted"
            >
              返回搜索
            </button>
          </div>
        )}

        {/* Analysis Results */}
        {data && !isAnalyzing && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-800 pb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 text-[10px] font-bold rounded border border-amber-500/20">AI GENERATED</span>
                  <h1 className="text-4xl font-bold text-white tracking-tight">{data.company}</h1>
                </div>
                <p className="text-xl text-slate-400 font-light italic">
                  &ldquo;{data.thesis}&rdquo;
                </p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setData(null)}
                  className="px-4 py-2 bg-slate-900 border border-slate-700 text-xs rounded hover:bg-slate-800 transition-all"
                >
                  重新搜索
                </button>
                <button className="px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded hover:bg-amber-400 transition-all flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" /> 导出报告
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Gap Report - Highlights */}
              <div className="md:col-span-2 lg:col-span-3">
                <div className="p-8 rounded-2xl bg-slate-900/80 border border-amber-500/40 gold-glow relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 text-amber-500/10 group-hover:text-amber-500/20 transition-all">
                    <Zap className="w-32 h-32 rotate-12" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-slate-950" />
                      </div>
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500">Gap Report</h2>
                        <h3 className="text-2xl font-bold text-white">结构性缝隙分析</h3>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {data.gap_report.map((gap, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="text-amber-500 font-bold text-lg leading-none">0{i+1}.</div>
                          <p className="text-sm text-slate-200 leading-relaxed font-medium">
                            {gap}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Standard Modules */}
              <AnalysisCard 
                title="收入模型 (Revenue)" 
                content={data.revenue} 
                icon={<DollarSign className="w-4 h-4" />}
                delay={100}
              />
              <AnalysisCard 
                title="增长质量 (Growth)" 
                content={data.growth} 
                icon={<TrendingUp className="w-4 h-4" />}
                delay={200}
              />
              <AnalysisCard 
                title="利润与现金流 (Profit)" 
                content={data.profit} 
                icon={<BarChart3 className="w-4 h-4" />}
                delay={300}
              />
              <AnalysisCard 
                title="成本结构 (Cost)" 
                content={data.cost} 
                icon={<Layers className="w-4 h-4" />}
                delay={400}
              />
              <AnalysisCard 
                title="行业定位 (Industry)" 
                content={data.industry} 
                icon={<Target className="w-4 h-4" />}
                delay={500}
              />
              <AnalysisCard 
                title="核心风险 (Risk)" 
                content={data.risk} 
                icon={<AlertTriangle className="w-4 h-4" />}
                delay={600}
                highlight
              />
            </div>

            <div className="mt-16 flex items-center justify-center">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4 max-w-2xl">
                <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  免责声明：本报告由 CompanyLens AI 生成，不构成任何投资建议。
                  AI 分析基于大规模语言模型及其训练数据，可能包含延迟、不准确或幻觉。
                  在进行任何投资决策前，请咨询专业投顾并以官方披露文件为准。
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 bg-slate-950 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50 grayscale">
            <div className="w-6 h-6 bg-slate-400 rounded flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-slate-950" />
            </div>
            <span className="text-sm font-bold tracking-tighter">CompanyLens</span>
          </div>
          <div className="flex gap-8 text-xs text-slate-500 font-medium uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500 transition-colors">关于我们</a>
            <a href="#" className="hover:text-amber-500 transition-colors">方法论</a>
            <a href="#" className="hover:text-amber-500 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-amber-500 transition-colors">API文档</a>
          </div>
          <p className="text-xs text-slate-600">
            © 2024 智研汇 (CompanyLens). All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
