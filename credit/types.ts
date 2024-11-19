// Kiểu dữ liệu dùng chung của ví trả sau

export interface Customer {
  id: string;
  creditScore: number; // 300–850, từ đối tác chấm điểm
  monthsOnWallet: number;
  hasFullEkyc: boolean;
}

export interface CreditLine {
  customerId: string;
  limitVnd: number;
  usedVnd: number;
  openedAt: Date;
}

export type Decision =
  | { approved: true; limitVnd: number }
  | { approved: false; reason: string };


// == ghi chú thay đổi ==
// - Cộng điểm cho khách eKYC đầy đủ
// - Ghi lý do từ chối cấp hạn mức
// - Chặn điểm trong khoảng 300–850
// - Tách kiểu dữ liệu dùng chung
// - Cộng điểm cho khách eKYC đầy đủ
