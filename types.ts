
export enum DigitalCompetency {
  INFO_LITERACY = "Khai thác dữ liệu & thông tin",
  COMMUNICATION = "Giao tiếp & hợp tác số",
  CONTENT_CREATION = "Sáng tạo nội dung số",
  SAFETY = "An toàn & bảo mật số",
  PROBLEM_SOLVING = "Giải quyết vấn đề số"
}

export interface Lesson {
  id: string;
  week: number;
  month: string;
  strand: string; // Chủ đề/Mạch nội dung
  lessonName: string; // Tên bài học
  periods: number; // Số tiết
  competencyIndicators: string; // Mã chỉ báo NLS
  integrationSuggestions: string; // Gợi ý lồng ghép
  notes: string; // Ghi chú
}

export interface AppState {
  grade: string;
  subject: string;
  level: string;
  lessons: Lesson[];
}
