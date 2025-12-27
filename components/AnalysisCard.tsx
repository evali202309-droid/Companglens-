
import React from 'react';

interface AnalysisCardProps {
  title: string;
  content: string;
  icon?: React.ReactNode;
  delay?: number;
  highlight?: boolean;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ title, content, icon, delay = 0, highlight = false }) => {
  return (
    <div 
      className={`p-5 rounded-lg border bg-slate-900/50 backdrop-blur-sm transition-all duration-500 hover:border-amber-500/50 ${highlight ? 'border-amber-500/40 gold-glow bg-slate-900/80' : 'border-slate-800'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-amber-500">{icon}</span>}
        <h3 className={`text-xs font-bold uppercase tracking-widest ${highlight ? 'text-amber-400' : 'text-slate-400'}`}>
          {title}
        </h3>
      </div>
      <p className="text-sm leading-relaxed text-slate-200 font-light">
        {content}
      </p>
    </div>
  );
};

export default AnalysisCard;
