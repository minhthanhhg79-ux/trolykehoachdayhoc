
import { DigitalCompetency } from "../types";

export const generateLessonIdeas = async (
  grade: string, 
  subject: string, 
  level: string
) => {
  const prompt = `
    Bạn là chuyên gia sư phạm Tiểu học. Hãy tạo kế hoạch dạy học chi tiết cho môn ${subject}, khối ${grade}, mức độ ${level}.
    Dựa trên CV 32/2018, 3456/BGDĐT và Khung năng lực số (NLS) mới nhất.
    Trả về một mảng JSON các bài học cho 35 tuần.
    Mỗi đối tượng trong mảng phải có:
    - week: số tuần (1-35)
    - month: tháng tương ứng
    - strand: Chủ đề/Mạch nội dung
    - lessonName: Tên bài học cụ thể
    - periods: Số tiết (thường 1 hoặc 2)
    - competencyIndicators: Mã chỉ báo NLS tích hợp (ví dụ: nl1.1, nl2.3)
    - integrationSuggestions: Gợi ý nội dung lồng ghép/điều chỉnh
    - notes: Ghi chú
  `;

  const systemInstruction = "Bạn là một chuyên gia lập kế hoạch giáo dục tiểu học Việt Nam. Luôn trả về dữ liệu dưới dạng JSON mảng các bài học.";

  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, systemInstruction }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to fetch from API');
    }

    const data = await response.json();
    return JSON.parse(data.text);
  } catch (error) {
    console.error("Gemini Service Error:", error);
    throw error;
  }
};
