import type { CreditLine } from "../credit/types";
import { dueDateFor } from "./dueDate";

export interface StatementLine {
  date: Date;
  description: string;
  amountVnd: number;
}

export interface Statement {
  customerId: string;
  period: string; // YYYY-MM
  totalVnd: number;
  minPaymentVnd: number;
  dueDate: Date;
  lines: StatementLine[];
}

const MIN_PAYMENT_RATE = 0.1;

export function buildStatement(line: CreditLine, period: string, items: StatementLine[]): Statement {
  const totalVnd = items.reduce((sum, i) => sum + i.amountVnd, 0);
  return {
    customerId: line.customerId,
    period,
    totalVnd,
    minPaymentVnd: Math.ceil(totalVnd * MIN_PAYMENT_RATE),
    dueDate: dueDateFor(period),
    lines: items,
  };
}


// == ghi chú thay đổi ==
// - Thêm mô tả cho từng dòng sao kê
// - Ghi chú cách tính ngày đến hạn
// - Sao kê gom giao dịch theo kỳ
// - Thêm mô tả cho từng dòng sao kê
// - Thêm khoản thanh toán tối thiểu
// - Thêm mô tả cho từng dòng sao kê
// - Sao kê gom giao dịch theo kỳ
// - Sao kê gom giao dịch theo kỳ
// - Đổi kỳ sao kê sang dạng YYYY-MM
