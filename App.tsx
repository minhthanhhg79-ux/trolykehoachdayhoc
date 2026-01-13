
import React, { useState } from 'react';
import { AppState, Lesson } from './types';
import { SUBJECTS, GRADES } from './constants';
import { generateLessonIdeas } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    grade: "Lớp 3",
    subject: "Tin học",
    level: "Cơ bản 1 (Với sự hướng dẫn)",
    lessons: []
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    try {
      const generatedLessons = await generateLessonIdeas(state.grade, state.subject, state.level);
      const lessonsWithId = generatedLessons.map((l: any, index: number) => ({
        ...l,
        id: Math.random().toString(36).substr(2, 9)
      }));
      setState(prev => ({ ...prev, lessons: lessonsWithId }));
    } catch (error) {
      alert("Có lỗi xảy ra khi tạo kế hoạch. Vui lòng kiểm tra lại cấu hình Vercel.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200 shadow-sm px-8 py-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 uppercase tracking-tight flex items-center gap-3">
              KẾ HOẠCH DẠY HỌC MÔN {state.subject.toUpperCase()}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-emerald-600 font-medium text-sm">
              <span className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-[10px]">✔</span>
              Khung năng lực số tích hợp - CV 3456/BGDĐT-GDPT
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['CV 3456/BGDĐT (MỚI NHẤT)', 'MẪU CV 2345/BGDĐT', 'CT GDPT 2018', 'THÔNG TƯ 02 (KHUNG NLS)'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded border border-slate-200">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Filters Area */}
        <div className="max-w-[1400px] mx-auto mt-10 p-6 bg-white border border-slate-100 rounded-2xl shadow-xl flex flex-wrap items-end gap-6">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1">Môn học</label>
            <select 
              value={state.subject}
              onChange={(e) => setState(prev => ({ ...prev, subject: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1">Khối lớp (Tối ưu AI)</label>
            <select 
              value={state.grade}
              onChange={(e) => setState(prev => ({ ...prev, grade: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="flex-[2] min-w-[300px]">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1">Mức độ đạt được</label>
            <select 
              value={state.level}
              onChange={(e) => setState(prev => ({ ...prev, level: e.target.value }))}
              className="w-full bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 text-sm font-semibold text-blue-700 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Cơ bản 1 (Với sự hướng dẫn)</option>
              <option>Cơ bản 2 (Tự chủ một phần)</option>
              <option>Nâng cao (Sáng tạo & Giải quyết vấn đề)</option>
            </select>
          </div>
          <button 
            onClick={handleGeneratePlan}
            disabled={isLoading}
            className="px-10 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm shadow-lg shadow-indigo-100 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? "Đang xử lý..." : "Thiết lập bằng AI"}
          </button>
        </div>
      </div>

      {/* Main Content: Table Section */}
      <div className="flex-1 p-8 max-w-[1400px] mx-auto w-full">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 bg-white border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-blue-900 font-bold border-l-4 border-blue-600 pl-3">
              KẾ HOẠCH DẠY HỌC MÔN {state.subject.toUpperCase()}
            </h2>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-md text-xs font-bold flex items-center gap-2 border border-emerald-200 hover:bg-emerald-200 transition-colors">
                <span className="text-lg">📥</span> Tải file Excel
              </button>
              <button className="px-4 py-1.5 bg-slate-800 text-white rounded-md text-xs font-bold flex items-center gap-2 hover:bg-slate-900 transition-colors">
                <span className="text-lg">🖨️</span> In PDF
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th rowSpan={2} className="px-4 py-4 border-r border-b border-slate-200 text-center w-24">Tuần, Tháng</th>
                  <th rowSpan={2} className="px-4 py-4 border-r border-b border-slate-200 w-48 text-center">Chủ đề/Mạch nội dung</th>
                  <th colSpan={2} className="px-4 py-2 border-r border-b border-slate-200 text-center bg-slate-100">Chương trình và sách giáo khoa</th>
                  <th rowSpan={2} className="px-4 py-4 border-r border-b border-slate-200 text-center w-32">Địa chỉ tích hợp NLS (Mã chỉ báo)</th>
                  <th rowSpan={2} className="px-4 py-4 border-r border-b border-slate-200 text-center">Gợi ý nội dung lồng ghép/ Điều chỉnh</th>
                  <th rowSpan={2} className="px-4 py-4 border-b border-slate-200 text-center w-24">Ghi chú</th>
                </tr>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-4 py-2 border-r border-b border-slate-200 text-center">Tên bài học</th>
                  <th className="px-4 py-2 border-r border-b border-slate-200 text-center w-20">Số tiết</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {state.lessons.length > 0 ? (
                  state.lessons.map((lesson) => (
                    <tr key={lesson.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-4 border-r border-slate-100 text-center font-medium">
                        Tuần {lesson.week}<br/>
                        <span className="text-[10px] text-slate-400">{lesson.month}</span>
                      </td>
                      <td className="px-4 py-4 border-r border-slate-100 font-bold text-slate-700">
                        {lesson.strand}
                      </td>
                      <td className="px-4 py-4 border-r border-slate-100 text-blue-700 font-medium italic">
                        {lesson.lessonName}
                      </td>
                      <td className="px-4 py-4 border-r border-slate-100 text-center font-bold">
                        {lesson.periods}
                      </td>
                      <td className="px-4 py-4 border-r border-slate-100 text-center">
                        <span className="px-2 py-1 bg-amber-50 text-amber-700 rounded text-[10px] font-bold border border-amber-200">
                          {lesson.competencyIndicators}
                        </span>
                      </td>
                      <td className="px-4 py-4 border-r border-slate-100 text-slate-600 text-xs leading-relaxed">
                        {lesson.integrationSuggestions}
                      </td>
                      <td className="px-4 py-4 text-slate-400 text-xs italic">
                        {lesson.notes || "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-4 py-20 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-4xl mb-4 opacity-20">📋</span>
                        <p className="text-slate-400 font-medium">Chưa có dữ liệu. Hãy chọn các thông số và nhấn "Thiết lập bằng AI".</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <footer className="py-6 text-center text-slate-400 text-[10px] font-medium uppercase tracking-widest">
        Hệ thống hỗ trợ lập kế hoạch dạy học số © 2025 - Theo chuẩn Bộ Giáo dục & Đào tạo
      </footer>
    </div>
  );
};

export default App;
