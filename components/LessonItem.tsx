
import React from 'react';
import { Lesson, DigitalCompetency } from '../types';
import { ICONS } from '../constants';

interface LessonItemProps {
  lesson: Lesson;
  onDelete: (id: string) => void;
  onEdit: (lesson: Lesson) => void;
}

const LessonItem: React.FC<LessonItemProps> = ({ lesson, onDelete, onEdit }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded uppercase tracking-wider mb-2">
            {lesson.subject}
          </span>
          <h4 className="text-lg font-bold text-slate-800">{lesson.topic}</h4>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(lesson)}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
          <button 
            onClick={() => onDelete(lesson.id)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <ICONS.Trash />
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase">Mục tiêu</p>
          <p className="text-sm text-slate-600 line-clamp-2">{lesson.objectives}</p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase">Hoạt động</p>
          <p className="text-sm text-slate-600 line-clamp-2">{lesson.activities}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {lesson.competencies.map((comp, idx) => (
          <span key={idx} className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-medium rounded-full border border-emerald-100">
            {comp}
          </span>
        ))}
        {lesson.digitalTools.map((tool, idx) => (
          <span key={idx} className="px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-medium rounded-full border border-amber-100">
            #{tool}
          </span>
        ))}
      </div>
    </div>
  );
};

export default LessonItem;
