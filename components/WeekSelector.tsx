
import React from 'react';

interface WeekSelectorProps {
  currentWeek: number;
  onSelectWeek: (week: number) => void;
}

const WeekSelector: React.FC<WeekSelectorProps> = ({ currentWeek, onSelectWeek }) => {
  return (
    <div className="bg-white border-r border-slate-200 w-64 flex-shrink-0 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">35 Tuần Học</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {Array.from({ length: 35 }, (_, i) => i + 1).map((week) => (
          <button
            key={week}
            onClick={() => onSelectWeek(week)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              currentWeek === week 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <span>Tuần {week}</span>
            {currentWeek === week && <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default WeekSelector;
