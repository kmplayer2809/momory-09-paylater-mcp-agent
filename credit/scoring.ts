import type { Customer } from "./types";

// Điểm tín dụng nội bộ: điểm đối tác + thâm niên dùng ví + eKYC, chặn trong khoảng 300–850
export function internalScore(c: Customer): number {
  const tenureBonus = Math.min(c.monthsOnWallet, 24) * 2;
  const ekycBonus = c.hasFullEkyc ? 10 : 0;
  return Math.max(300, Math.min(850, c.creditScore + tenureBonus + ekycBonus));
}

export function riskBand(score: number): "low" | "medium" | "high" {
  if (score >= 720) return "low";
  if (score >= 650) return "medium";
  return "high";
}


// == ghi chú thay đổi ==
// - Thêm kiểm tra số tiền âm khi chi tiêu
// - Cộng điểm cho khách eKYC đầy đủ
// - Thêm kiểm tra số tiền âm khi chi tiêu
// - Cộng điểm cho khách eKYC đầy đủ
// - Chặn điểm trong khoảng 300–850
// - Tách kiểu dữ liệu dùng chung
// - Thêm kiểm tra số tiền âm khi chi tiêu
// - Tách kiểu dữ liệu dùng chung
// - Thêm phân nhóm rủi ro theo điểm
// - Chặn điểm trong khoảng 300–850
