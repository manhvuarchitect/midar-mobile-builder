import{c as _,$ as J,r as s,u as X,ag as g,j as n,a8 as Z,w as l,x as h,a2 as nn,L as en,b4 as G,ba as rn,a6 as tn,f as E,g as an,aT as on,b8 as sn,aP as cn,X as ln,R as hn,l as A,z as w,ad as M}from"./index-B4qqOgWv.js";import{C as V}from"./MidarSettingsProfile-lMbxPmWk.js";import{T as dn}from"./table-Dt3On0h0.js";import"./moon-DHvzM_ny.js";import"./languages-7NCm8OLz.js";/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]],U=_("file-code",gn);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],pn=_("radio",un);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],yn=_("server",mn),B=`/**\r
 * MIDAR MANAGER — CENTRAL VARIABLE REGISTRY\r
 * Tất cả biến dữ liệu dự án tập trung tại đây.\r
 * Cập nhật file này mỗi khi thêm field mới.\r
 * Last updated: v2026.11.25.b1\r
 */\r
\r
import { deriveProjectMetrics, getLoaiCongTrinhLabel } from './projectBrief.ts';\r
import { resolveProvinceName } from './priceList.ts';\r
\r
export interface PaymentSchedule {\r
  round: number;          // Đợt 1, 2, 3...\r
  label: string;          // "Đặt cọc", "Nghiệm thu móng"...\r
  percentage: number;     // 20, 40, 40\r
  amount: number;         // tự tính = totalValue * percentage / 100\r
  dueDate: string;        // ISO date — lấy từ hợp đồng, KHÔNG nhập tay\r
  paidAt?: string;        // ngày đã thanh toán thực tế\r
  scope: 'design' | 'build' | 'both';  // đợt này thuộc phạm vi nào\r
}\r
\r
// ── 1. NHÓM BIẾN TÀI CHÍNH DỰ ÁN (PROJECT_FINANCE_VARIABLES) ─────────\r
export const PROJECT_FINANCE_VARIABLES = {\r
  contractValue: {\r
    key: 'contractValue',\r
    token: '{GIA_TRI_HOP_DONG}',\r
    label: 'Tổng giá trị hợp đồng',\r
    description: 'Tổng giá trị hợp đồng thiết kế & thi công (VNĐ)',\r
    type: 'number'\r
  },\r
  paidAmount: {\r
    key: 'paidAmount',\r
    token: '{DA_THU_TIEN}',\r
    label: 'Đã thực thu',\r
    description: 'Tổng tiền đã thực thu từ các đợt thanh toán (status === paid)',\r
    type: 'number'\r
  },\r
  receivableAmount: {\r
    key: 'receivableAmount',\r
    token: '{CONG_NO_PHAI_THU}',\r
    label: 'Công nợ phải thu',\r
    description: 'Số tiền còn lại cần thu khách hàng (contractValue - paidAmount)',\r
    type: 'number'\r
  },\r
  estimatedCost: {\r
    key: 'estimatedCost',\r
    token: '{CHI_PHI_DU_TOAN}',\r
    label: 'Giá vốn dự toán',\r
    description: 'Giá vốn và chi phí dự toán BOQ công trình (totalFactoryCost)',\r
    type: 'number'\r
  },\r
  actualCost: {\r
    key: 'actualCost',\r
    token: '{CHI_PHI_THUC_TE}',\r
    label: 'Chi phí thực tế',\r
    description: 'Chi phí đã ghi nhận giải ngân thực tế',\r
    type: 'number'\r
  },\r
  grossProfit: {\r
    key: 'grossProfit',\r
    token: '{LOI_NHUAN_GOP}',\r
    label: 'Lợi nhuận gộp',\r
    description: 'Lợi nhuận gộp sau chi phí (contractValue - actualCost)',\r
    type: 'number'\r
  },\r
  profitMarginPercent: {\r
    key: 'profitMarginPercent',\r
    token: '{TY_SUAT_LOI_NHUAN}',\r
    label: 'Tỷ suất lợi nhuận',\r
    description: 'Tỷ suất lợi nhuận gộp (%)',\r
    type: 'number'\r
  }\r
} as const;\r
\r
// ── 2. NHÓM BIẾN TỔNG HỢP BÁO CÁO TOÀN HỆ THỐNG (PORTFOLIO_ANALYTICS_VARIABLES) ──\r
export const PORTFOLIO_ANALYTICS_VARIABLES = {\r
  totalProjects: {\r
    key: 'totalProjects',\r
    label: 'Tổng dự án quản lý',\r
    unit: 'dự án',\r
    description: 'Tổng số dự án trong toàn hệ sinh thái'\r
  },\r
  activeProjectsCount: {\r
    key: 'activeProjectsCount',\r
    label: 'Đang triển khai',\r
    unit: 'dự án',\r
    description: 'Số lượng dự án đang thực hiện'\r
  },\r
  pendingProjectsCount: {\r
    key: 'pendingProjectsCount',\r
    label: 'Chờ duyệt / Tạm dừng',\r
    unit: 'dự án',\r
    description: 'Số lượng dự án đang chờ duyệt hoặc xử lý'\r
  },\r
  completedProjectsCount: {\r
    key: 'completedProjectsCount',\r
    label: 'Đã bàn giao',\r
    unit: 'dự án',\r
    description: 'Số lượng dự án đã bàn giao và hoàn thành'\r
  },\r
  totalContractValue: {\r
    key: 'totalContractValue',\r
    label: 'Tổng giá trị Hợp đồng',\r
    unit: 'VNĐ',\r
    description: 'Tổng giá trị hợp đồng của tất cả các dự án'\r
  },\r
  totalCollectedRevenue: {\r
    key: 'totalCollectedRevenue',\r
    label: 'Đã thực thu',\r
    unit: 'VNĐ',\r
    description: 'Tổng số tiền đã thực thu từ tất cả các dự án'\r
  },\r
  totalReceivable: {\r
    key: 'totalReceivable',\r
    label: 'Công nợ phải thu',\r
    unit: 'VNĐ',\r
    description: 'Tổng công nợ còn phải thu từ khách hàng'\r
  },\r
  totalActualCost: {\r
    key: 'totalActualCost',\r
    label: 'Chi phí Đã ghi nhận',\r
    unit: 'VNĐ',\r
    description: 'Tổng chi phí thực tế / dự toán đã ghi nhận'\r
  },\r
  totalMaterialBoqCost: {\r
    key: 'totalMaterialBoqCost',\r
    label: 'Chi phí Vật tư / BOQ',\r
    unit: 'VNĐ',\r
    description: 'Tổng chi phí vật tư và thi công dự toán từ BOQ'\r
  },\r
  totalMonthlyPayroll: {\r
    key: 'totalMonthlyPayroll',\r
    label: 'Tổng quỹ lương tháng',\r
    unit: 'VNĐ',\r
    description: 'Tổng quỹ lương & phụ cấp toàn bộ nhân sự trong kỳ'\r
  },\r
  totalAllocatedLaborCost: {\r
    key: 'totalAllocatedLaborCost',\r
    label: 'Chi phí nhân sự phân bổ',\r
    unit: 'VNĐ',\r
    description: 'Tổng chi phí nhân sự đã phân bổ vào các dự án'\r
  },\r
  totalCombinedCost: {\r
    key: 'totalCombinedCost',\r
    label: 'Tổng chi phí hợp nhất',\r
    unit: 'VNĐ',\r
    description: 'Tổng chi phí hợp nhất = Chi phí vật tư/BOQ + Chi phí nhân sự phân bổ'\r
  },\r
  totalGrossProfit: {\r
    key: 'totalGrossProfit',\r
    label: 'Lợi nhuận Gộp',\r
    unit: 'VNĐ',\r
    description: 'Tổng lợi nhuận gộp toàn bộ dự án (sau khi trừ chi phí hợp nhất)'\r
  },\r
  overallMarginPercent: {\r
    key: 'overallMarginPercent',\r
    label: 'Biên độ lợi nhuận gộp',\r
    unit: '%',\r
    description: 'Tỷ suất lợi nhuận gộp trung bình toàn hệ thống (%)'\r
  }\r
} as const;\r
\r
// ── 2B. BIẾN CẤU HÌNH LƯƠNG & CHẤM CÔNG CÁ NHÂN (HRM_PAYROLL_VARIABLES) ──\r
export const HRM_PAYROLL_VARIABLES = {\r
  baseSalary: {\r
    key: 'baseSalary',\r
    token: '{LUONG_CO_BAN}',\r
    label: 'Lương cơ bản',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Mức lương cơ bản tháng của nhân sự'\r
  },\r
  allowance: {\r
    key: 'allowance',\r
    token: '{PHU_CAP_CO_DINH}',\r
    label: 'Phụ cấp cố định',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Phụ cấp chức vụ, ăn trưa, xăng xe cố định hàng tháng'\r
  },\r
  standardWorkDays: {\r
    key: 'standardWorkDays',\r
    token: '{NGAY_CONG_CHUAN}',\r
    label: 'Ngày công chuẩn',\r
    unit: 'ngày',\r
    type: 'number',\r
    description: 'Số ngày công tiêu chuẩn trong tháng (mặc định 26 ngày)'\r
  },\r
  actualWorkDays: {\r
    key: 'actualWorkDays',\r
    token: '{NGAY_CONG_THUC_TE}',\r
    label: 'Ngày công thực tế',\r
    unit: 'ngày',\r
    type: 'number',\r
    description: 'Số ngày công thực tế chấm công trong kỳ từ HRM Hub'\r
  },\r
  overtimeHours: {\r
    key: 'overtimeHours',\r
    token: '{GIO_TANG_CA}',\r
    label: 'Giờ tăng ca (OT)',\r
    unit: 'giờ',\r
    type: 'number',\r
    description: 'Tổng số giờ làm thêm / tăng ca ghi nhận trong tháng'\r
  },\r
  kpiBonus: {\r
    key: 'kpiBonus',\r
    token: '{THUONG_KPI_DU_AN}',\r
    label: 'Thưởng KPI dự án',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Thưởng hiệu suất / hoàn thành tiến độ dự án'\r
  },\r
  dailyWage: {\r
    key: 'dailyWage',\r
    token: '{LUONG_NGAY}',\r
    label: 'Tiền lương một ngày công',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tiền lương một ngày công = (Lương CB + Phụ cấp) / Ngày công chuẩn'\r
  },\r
  hourlyWage: {\r
    key: 'hourlyWage',\r
    token: '{LUONG_GIO}',\r
    label: 'Tiền lương một giờ công',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tiền lương một giờ công = Lương ngày / Giờ công tiêu chuẩn (8h)'\r
  },\r
  otPay: {\r
    key: 'otPay',\r
    token: '{TIEN_TANG_CA}',\r
    label: 'Tiền lương làm thêm giờ (OT)',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tổng tiền làm thêm giờ theo hệ số ngày thường, ngày nghỉ, ngày lễ'\r
  },\r
  grossPay: {\r
    key: 'grossPay',\r
    token: '{TONG_THU_NHAP}',\r
    label: 'Tổng thu nhập (Gross)',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tổng thu nhập trước khi trích nộp bảo hiểm và thuế'\r
  },\r
  employeeInsurance: {\r
    key: 'employeeInsurance',\r
    token: '{BAO_HIEM_NLD}',\r
    label: 'Bảo hiểm người lao động',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Phần bảo hiểm xã hội, y tế, thất nghiệp người lao động đóng'\r
  },\r
  employerInsurance: {\r
    key: 'employerInsurance',\r
    token: '{BAO_HIEM_DN}',\r
    label: 'Bảo hiểm người sử dụng LĐ',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Phần bảo hiểm doanh nghiệp đóng'\r
  },\r
  taxableIncome: {\r
    key: 'taxableIncome',\r
    token: '{THU_NHAP_TINH_THUE}',\r
    label: 'Thu nhập tính thuế TNCN',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Thu nhập chịu thuế sau khi trừ bảo hiểm và giảm trừ gia cảnh'\r
  },\r
  personalIncomeTax: {\r
    key: 'personalIncomeTax',\r
    token: '{THUE_TNCN}',\r
    label: 'Thuế thu nhập cá nhân (PIT)',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Thuế thu nhập cá nhân tính theo biểu lũy tiến từng phần'\r
  },\r
  netPay: {\r
    key: 'netPay',\r
    token: '{LUONG_THUC_NHAN}',\r
    label: 'Lương thực nhận (Net)',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tiền lương thực nhận sau khi trừ bảo hiểm và thuế TNCN'\r
  },\r
  employerCost: {\r
    key: 'employerCost',\r
    token: '{CHI_PHI_DOANH_NGHIEP}',\r
    label: 'Tổng chi phí nhân sự công ty',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tổng chi phí nhân sự thực tế doanh nghiệp chi trả = Gross + Bảo hiểm DN'\r
  },\r
  payrollPeriod: {\r
    key: 'payrollPeriod',\r
    token: '{KY_LUONG}',\r
    label: 'Kỳ tính lương',\r
    unit: 'tháng',\r
    type: 'string (YYYY-MM)',\r
    description: 'Kỳ tính lương (định dạng năm-tháng, ví dụ 2026-11)'\r
  },\r
  totalSalaryPayable: {\r
    key: 'totalSalaryPayable',\r
    token: '{TONG_LUONG_THUC_NHAN}',\r
    label: 'Tổng lương thực nhận',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Tổng thu nhập thực nhận = ((Lương CB + Phụ cấp) / Ngày công chuẩn) * Ngày công TT + OT + Thưởng KPI'\r
  },\r
  insuranceBaseSalary: {\r
    key: 'insuranceBaseSalary',\r
    token: '{LUONG_DONG_BH}',\r
    label: 'Lương đóng BHXH',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Mức lương làm căn cứ trích nộp bảo hiểm xã hội bắt buộc theo bảng kế toán'\r
  },\r
  allowances: {\r
    key: 'allowances',\r
    token: '{PHU_CAP}',\r
    label: 'Các khoản phụ cấp',\r
    unit: 'VNĐ',\r
    type: 'Allowance[]',\r
    description: 'Danh sách các khoản phụ cấp hàng tháng (ăn trưa, trách nhiệm, điện thoại...)'\r
  },\r
  isSubjectToInsurance: {\r
    key: 'isSubjectToInsurance',\r
    token: '{TINH_BH_PHU_CAP}',\r
    label: 'Phụ cấp tính BHXH',\r
    unit: 'boolean',\r
    type: 'boolean',\r
    description: 'Cờ xác định khoản phụ cấp có tính vào nền đóng BHXH hay không'\r
  },\r
  otRateNormal: {\r
    key: 'otRateNormal',\r
    token: '{HE_SO_OT_THUONG}',\r
    label: 'Hệ số OT ngày thường',\r
    unit: 'hệ số',\r
    type: 'number',\r
    description: 'Hệ số lương làm thêm giờ ngày làm việc bình thường (1.5)'\r
  },\r
  otRateWeekend: {\r
    key: 'otRateWeekend',\r
    token: '{HE_SO_OT_CUOI_TUAN}',\r
    label: 'Hệ số OT cuối tuần',\r
    unit: 'hệ số',\r
    type: 'number',\r
    description: 'Hệ số lương làm thêm giờ ngày nghỉ hàng tuần / Chủ nhật (2.0)'\r
  },\r
  otRateHoliday: {\r
    key: 'otRateHoliday',\r
    token: '{HE_SO_OT_LE}',\r
    label: 'Hệ số OT ngày lễ',\r
    unit: 'hệ số',\r
    type: 'number',\r
    description: 'Hệ số lương làm thêm giờ ngày lễ, Tết, ngày nghỉ có hưởng lương (3.0)'\r
  },\r
  employmentType: {\r
    key: 'employmentType',\r
    token: '{LOAI_LAO_DONG}',\r
    label: 'Loại lao động',\r
    unit: 'enum',\r
    type: 'enum',\r
    description: 'Loại lao động: OFFICIAL (Chính thức) | PROBATION (Thử việc) | COLLABORATOR (Cộng tác viên) | INTERN (Thực tập)'\r
  },\r
  standardWorkingDays: {\r
    key: 'standardWorkingDays',\r
    token: '{NGAY_CONG_CHUAN_THANG}',\r
    label: 'Ngày công chuẩn tháng',\r
    unit: 'ngày',\r
    type: 'number',\r
    description: 'Số ngày làm việc tiêu chuẩn trong tháng (24 hoặc 26 ngày theo thỏa thuận với kế toán)'\r
  },\r
  salaryAdvances: {\r
    key: 'salaryAdvances',\r
    token: '{TAM_UNG}',\r
    label: 'Tạm ứng lương',\r
    unit: 'VNĐ',\r
    type: 'SalaryAdvance[]',\r
    description: 'Danh sách các khoản đề nghị tạm ứng lương trong kỳ'\r
  },\r
  advanceDeduction: {\r
    key: 'advanceDeduction',\r
    token: '{KHAU_TRU_TAM_UNG}',\r
    label: 'Khấu trừ tạm ứng',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Khoản khấu trừ tạm ứng lương đã giải ngân vào phiếu lương kỳ tính'\r
  },\r
  unionFeeEmployer: {\r
    key: 'unionFeeEmployer',\r
    token: '{KPCD_DN}',\r
    label: 'Kinh phí công đoàn doanh nghiệp',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Kinh phí công đoàn (KPCĐ) phần doanh nghiệp đóng (2% quỹ lương tính BH)'\r
  },\r
  projectAllocationRule: {\r
    key: 'projectAllocationRule',\r
    token: '{QUY_TAC_PHAN_BO}',\r
    label: 'Quy tắc phân bổ dự án',\r
    unit: 'enum',\r
    type: 'enum',\r
    description: 'Quy tắc phân bổ giá vốn nhân sự vào dự án: BY_HOURS | BY_TASK_WEIGHT | HYBRID'\r
  },\r
  taxMethod: {\r
    key: 'taxMethod',\r
    token: '{PHUONG_PHAP_THUE}',\r
    label: 'Phương pháp tính thuế TNCN',\r
    unit: 'enum',\r
    type: 'enum',\r
    description: 'Phương pháp tính thuế TNCN: PROGRESSIVE (Lũy tiến) | FLAT_WITHHOLDING (Khấu trừ cố định 10%) | EXEMPT (Miễn)'\r
  }\r
} as const;\r
\r
// ── 2C. BIẾN PHÂN BỔ NHÂN SỰ THEO DỰ ÁN (PROJECT_ALLOCATION_VARIABLES) ──\r
export const PROJECT_ALLOCATION_VARIABLES = {\r
  projectHours: {\r
    key: 'projectHours',\r
    token: '{GIO_CONG_DU_AN}',\r
    label: 'Số giờ công dự án',\r
    unit: 'giờ',\r
    type: 'number',\r
    description: 'Số giờ công thực tế nhân sự làm việc trên công trình'\r
  },\r
  projectParticipationPercent: {\r
    key: 'projectParticipationPercent',\r
    token: '{TY_LE_THAM_GIA_DU_AN}',\r
    label: 'Tỷ trọng tham gia dự án',\r
    unit: '%',\r
    type: 'number (%)',\r
    description: 'Tỷ trọng % thời gian/khối lượng nhân sự tham gia vào dự án (0–100%)'\r
  },\r
  allocatedLaborCost: {\r
    key: 'allocatedLaborCost',\r
    token: '{CHI_PHI_NHAN_SU_DU_AN}',\r
    label: 'Chi phí nhân sự dự án',\r
    unit: 'VNĐ',\r
    type: 'number (VNĐ)',\r
    description: 'Chi phí lương phân bổ cho dự án = Tổng lương thực nhận * (Tỷ lệ tham gia / 100)'\r
  }\r
} as const;\r
\r
// ── 3. TỪ ĐIỂN ÁNH XẠ TRẠNG THÁI & NHÂN SỰ DÙNG CHUNG ──────────────────\r
export interface ProjectStatusMeta {\r
  key: string;\r
  label: string;\r
  badgeClass: string;\r
  iconName: 'Activity' | 'Clock' | 'CheckCircle2' | 'PauseCircle' | 'AlertCircle';\r
}\r
\r
export const PROJECT_STATUS_DICTIONARY: Record<string, ProjectStatusMeta> = {\r
  active: {\r
    key: 'active',\r
    label: 'Đang chạy',\r
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',\r
    iconName: 'Activity'\r
  },\r
  in_progress: {\r
    key: 'in_progress',\r
    label: 'Đang chạy',\r
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',\r
    iconName: 'Activity'\r
  },\r
  doing: {\r
    key: 'doing',\r
    label: 'Đang chạy',\r
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',\r
    iconName: 'Activity'\r
  },\r
  pending: {\r
    key: 'pending',\r
    label: 'Chờ xử lý',\r
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800',\r
    iconName: 'Clock'\r
  },\r
  waiting: {\r
    key: 'waiting',\r
    label: 'Chờ xử lý',\r
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800',\r
    iconName: 'Clock'\r
  },\r
  completed: {\r
    key: 'completed',\r
    label: 'Hoàn thành',\r
    badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200 dark:border-purple-800',\r
    iconName: 'CheckCircle2'\r
  },\r
  done: {\r
    key: 'done',\r
    label: 'Hoàn thành',\r
    badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200 dark:border-purple-800',\r
    iconName: 'CheckCircle2'\r
  },\r
  paused: {\r
    key: 'paused',\r
    label: 'Tạm dừng',\r
    badgeClass: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700',\r
    iconName: 'PauseCircle'\r
  },\r
  urgent: {\r
    key: 'urgent',\r
    label: 'Ưu tiên gấp',\r
    badgeClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-800',\r
    iconName: 'AlertCircle'\r
  }\r
};\r
\r
export function getProjectStatusLabel(status?: string, language?: string): string {\r
  if (!status) return 'Chờ xử lý';\r
  const clean = String(status).toLowerCase().trim();\r
  return PROJECT_STATUS_DICTIONARY[clean]?.label || (clean === 'in_progress' ? 'Đang chạy' : status);\r
}\r
\r
// ── 2.4. TỪ ĐIỂN VAI TRÒ HỆ THỐNG SSOT (HR-1, HR-2, HR-6) ────────\r
export interface SystemRoleMeta {\r
  key: string;\r
  label: string;\r
  shortLabel: string;\r
  badgeClass: string;\r
  dotColor: string;\r
  description: string;\r
}\r
\r
export const SYSTEM_ROLE_DICTIONARY: Record<string, SystemRoleMeta> = {\r
  ADMIN: {\r
    key: 'ADMIN',\r
    label: 'Quản trị viên',\r
    shortLabel: 'Admin',\r
    badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border border-purple-200 dark:border-purple-800',\r
    dotColor: 'bg-purple-500',\r
    description: 'Toàn quyền cấu hình, quản trị người dùng, dự án và tài chính'\r
  },\r
  HR_MANAGER: {\r
    key: 'HR_MANAGER',\r
    label: 'Quản lý Nhân sự',\r
    shortLabel: 'HR Manager',\r
    badgeClass: 'bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300 border border-pink-200 dark:border-pink-800',\r
    dotColor: 'bg-pink-500',\r
    description: 'Quản lý hồ sơ nhân sự, tuyển dụng, nghỉ việc, duyệt công và tính lương'\r
  },\r
  PROJECT_MANAGER: {\r
    key: 'PROJECT_MANAGER',\r
    label: 'Quản lý Dự án',\r
    shortLabel: 'Project Manager',\r
    badgeClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800',\r
    dotColor: 'bg-blue-500',\r
    description: 'Điều phối dự án, phân công công việc, phê duyệt tiến độ và ngân sách'\r
  },\r
  ACCOUNTANT: {\r
    key: 'ACCOUNTANT',\r
    label: 'Kế toán',\r
    shortLabel: 'Kế toán',\r
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800',\r
    dotColor: 'bg-amber-500',\r
    description: 'Quản lý tài chính, theo dõi thu chi, chốt bảng lương và thuế'\r
  },\r
  STAFF: {\r
    key: 'STAFF',\r
    label: 'Nhân viên',\r
    shortLabel: 'Nhân viên',\r
    badgeClass: 'bg-slate-50 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 border border-slate-200 dark:border-slate-700',\r
    dotColor: 'bg-slate-400',\r
    description: 'Thực thi công việc được giao, chấm công, gửi đơn từ và xem phiếu lương'\r
  },\r
  CTV: {\r
    key: 'CTV',\r
    label: 'Cộng tác viên',\r
    shortLabel: 'CTV',\r
    badgeClass: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800',\r
    dotColor: 'bg-cyan-500',\r
    description: 'Cộng tác viên ngoài công ty, chỉ truy cập dự án/thư mục/công việc được giao trong phạm vi cho phép'\r
  }\r
};\r
\r
export function getSystemRoleMeta(role?: string): SystemRoleMeta {\r
  if (!role) return SYSTEM_ROLE_DICTIONARY.STAFF;\r
  const upper = String(role).toUpperCase().trim();\r
  if (SYSTEM_ROLE_DICTIONARY[upper]) return SYSTEM_ROLE_DICTIONARY[upper];\r
  if (upper === 'MANAGER') return SYSTEM_ROLE_DICTIONARY.PROJECT_MANAGER;\r
  if (upper === 'MEMBER' || upper === 'USER') return SYSTEM_ROLE_DICTIONARY.STAFF;\r
  if (upper === 'GUEST') return SYSTEM_ROLE_DICTIONARY.STAFF;\r
  return {\r
    key: upper,\r
    label: upper,\r
    shortLabel: upper,\r
    badgeClass: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700',\r
    dotColor: 'bg-gray-400',\r
    description: 'Vai trò tùy chỉnh'\r
  };\r
}\r
\r
export function getSystemRoleLabel(role?: string): string {\r
  return getSystemRoleMeta(role).label;\r
}\r
\r
// ── 2.5. TỪ ĐIỂN TRẠNG THÁI TÀI KHOẢN NHÂN SỰ SSOT (HR-1, HR-2, HR-6) ────────\r
export interface UserStatusMeta {\r
  key: string;\r
  label: string;\r
  badgeClass: string;\r
  dotColor: string;\r
}\r
\r
export const USER_STATUS_DICTIONARY: Record<string, UserStatusMeta> = {\r
  INVITED: {\r
    key: 'INVITED',\r
    label: 'Đã gửi lời mời',\r
    badgeClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 border border-sky-200 dark:border-sky-800',\r
    dotColor: 'bg-sky-500'\r
  },\r
  PENDING_APPROVAL: {\r
    key: 'PENDING_APPROVAL',\r
    label: 'Chờ duyệt',\r
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800',\r
    dotColor: 'bg-amber-500'\r
  },\r
  ACTIVE: {\r
    key: 'ACTIVE',\r
    label: 'Hoạt động',\r
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800',\r
    dotColor: 'bg-emerald-500'\r
  },\r
  SUSPENDED: {\r
    key: 'SUSPENDED',\r
    label: 'Tạm khóa',\r
    badgeClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-800',\r
    dotColor: 'bg-rose-500'\r
  },\r
  OFFBOARDING: {\r
    key: 'OFFBOARDING',\r
    label: 'Đang bàn giao',\r
    badgeClass: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300 border border-orange-200 dark:border-orange-800',\r
    dotColor: 'bg-orange-500'\r
  },\r
  TERMINATED: {\r
    key: 'TERMINATED',\r
    label: 'Đã nghỉ việc',\r
    badgeClass: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border border-gray-200 dark:border-gray-700',\r
    dotColor: 'bg-gray-400'\r
  },\r
  REJECTED: {\r
    key: 'REJECTED',\r
    label: 'Đã từ chối',\r
    badgeClass: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 border border-red-200 dark:border-red-800',\r
    dotColor: 'bg-red-500'\r
  }\r
};\r
\r
export function getUserStatusMeta(status?: string): UserStatusMeta {\r
  if (!status) return USER_STATUS_DICTIONARY.ACTIVE;\r
  const upper = String(status).toUpperCase().trim();\r
  if (USER_STATUS_DICTIONARY[upper]) return USER_STATUS_DICTIONARY[upper];\r
  if (upper === 'PENDING') return USER_STATUS_DICTIONARY.PENDING_APPROVAL;\r
  return {\r
    key: upper,\r
    label: upper,\r
    badgeClass: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700',\r
    dotColor: 'bg-gray-400'\r
  };\r
}\r
\r
export function getUserStatusLabel(status?: string): string {\r
  return getUserStatusMeta(status).label;\r
}\r
\r
export interface ResolvedAssignee {\r
  id: string;\r
  staffCode: string;\r
  fullName: string;\r
  role: string;\r
  displayName: string;\r
  avatar?: string;\r
}\r
\r
/**\r
 * Phân giải UUID hoặc ID nhân sự thành cấu trúc định danh chuẩn: { staffCode, fullName, role, displayName }\r
 * Tuyệt đối không hiển thị chuỗi UUID thô hoặc [object Object] lên giao diện.\r
 */\r
export function resolveAssigneeLabel(\r
  assigneeIdOrName: any,\r
  users: any[] = []\r
): ResolvedAssignee {\r
  if (!assigneeIdOrName) {\r
    return {\r
      id: '',\r
      staffCode: 'CG',\r
      fullName: 'Chưa giao',\r
      role: 'Chưa phân công',\r
      displayName: 'Chưa giao'\r
    };\r
  }\r
\r
  // 0. Nếu tham số truyền vào đã là object user\r
  if (typeof assigneeIdOrName === 'object' && assigneeIdOrName !== null) {\r
    const obj = assigneeIdOrName;\r
    const fullName = (obj.fullName || obj.name || obj.username || 'Thành viên').trim();\r
    let staffCode = obj.staffCode ? String(obj.staffCode).trim().toUpperCase() : '';\r
    if (!staffCode || staffCode.includes('[') || staffCode.includes('OBJECT')) {\r
      const words = fullName.split(/\\s+/).filter(Boolean);\r
      staffCode = words.length >= 2\r
        ? (words[0][0] + words[words.length - 1][0]).toUpperCase()\r
        : (fullName.slice(0, 2) || 'NS').toUpperCase();\r
    }\r
    const role = obj.jobTitle || (obj.role === 'ADMIN' ? 'Quản trị viên' : obj.role) || 'Quản trị viên';\r
    return {\r
      id: String(obj.id || obj._id || ''),\r
      staffCode,\r
      fullName,\r
      role,\r
      displayName: \`\${staffCode} · \${fullName}\`,\r
      avatar: obj.avatarUrl || obj.avatar\r
    };\r
  }\r
\r
  const raw = String(assigneeIdOrName).trim();\r
  if (!raw || raw === '[object Object]') {\r
    return {\r
      id: '',\r
      staffCode: 'CG',\r
      fullName: 'Chưa giao',\r
      role: 'Chưa phân công',\r
      displayName: 'Chưa giao'\r
    };\r
  }\r
\r
  // 1. Tìm theo ID (UUID hoặc ID ngắn), username hoặc staffCode\r
  const matchedUser = users.find(u => {\r
    if (!u) return false;\r
    const uId = String(u.id || u._id || '').toLowerCase();\r
    const uName = String(u.name || u.fullName || u.username || '').toLowerCase();\r
    const uStaff = String(u.staffCode || '').toLowerCase();\r
    const rLower = raw.toLowerCase();\r
    return uId === rLower || uName === rLower || (uStaff && uStaff === rLower);\r
  });\r
\r
  if (matchedUser) {\r
    const fullName = matchedUser.fullName || matchedUser.name || 'Thành viên';\r
    const staffCode = (\r
      matchedUser.staffCode ||\r
      (matchedUser.name || matchedUser.username || 'NS').slice(0, 2)\r
    ).toUpperCase();\r
    const role = matchedUser.jobTitle || (matchedUser.role === 'ADMIN' ? 'Quản trị viên' : matchedUser.role) || 'Quản trị viên';\r
    return {\r
      id: matchedUser.id || raw,\r
      staffCode,\r
      fullName,\r
      role,\r
      displayName: \`\${staffCode} · \${fullName}\`,\r
      avatar: matchedUser.avatarUrl || matchedUser.avatar\r
    };\r
  }\r
\r
  // 2. Nếu là chuỗi UUID hoặc ID kỹ thuật không tìm thấy trong users -> Trả về "Nhân sự không xác định"\r
  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw);\r
  const isIdLike = isUUID || raw.startsWith('u_') || raw.startsWith('usr_') || raw.startsWith('user-') || raw.startsWith('unknown');\r
  if (isIdLike) {\r
    return {\r
      id: raw,\r
      staffCode: 'KD',\r
      fullName: 'Nhân sự không xác định',\r
      role: 'Không xác định',\r
      displayName: 'Nhân sự không xác định'\r
    };\r
  }\r
\r
  // 3. Nếu là tên thường (VD: "manh", "Ly", "Admin", "Midar Admin")\r
  const words = raw.split(/\\s+/).filter(Boolean);\r
  if (words.length > 0 && !raw.startsWith('u_') && !raw.startsWith('usr_')) {\r
    const staffCode = words.length >= 2 \r
      ? (words[0][0] + words[words.length - 1][0]).toUpperCase()\r
      : (raw.slice(0, 2) || 'NS').toUpperCase();\r
\r
    const role = raw.toLowerCase().includes('admin') ? 'Quản trị viên' : 'Chủ trì thiết kế';\r
    return {\r
      id: raw,\r
      staffCode,\r
      fullName: raw,\r
      role,\r
      displayName: \`\${staffCode} · \${raw}\`\r
    };\r
  }\r
\r
  return {\r
    id: raw,\r
    staffCode: 'KD',\r
    fullName: 'Nhân sự không xác định',\r
    role: 'Không xác định',\r
    displayName: 'Nhân sự không xác định'\r
  };\r
}\r
\r
// ── 3.1. ĐỊNH DANH PHÂN CÔNG CÔNG VIỆC NHIỀU NGƯỜI (HR-3 TaskAssignee) ────────\r
export interface TaskAssigneeInfo {\r
  id: string;\r
  taskId: string;\r
  userId: string;\r
  role: 'OWNER' | 'CONTRIBUTOR' | 'REVIEWER' | 'WATCHER';\r
  allocationPercent?: number;\r
  assignedAt?: string | Date;\r
  unassignedAt?: string | Date | null;\r
  unassignReason?: string | null;\r
  user?: any;\r
  displayName: string;\r
  staffCode: string;\r
  fullName: string;\r
  avatar?: string;\r
  isActive: boolean;\r
}\r
\r
export interface ResolvedTaskAssignees {\r
  activeAssignees: TaskAssigneeInfo[];\r
  owner: TaskAssigneeInfo | null;\r
  contributors: TaskAssigneeInfo[];\r
  reviewers: TaskAssigneeInfo[];\r
  watchers: TaskAssigneeInfo[];\r
  unassignedHistory: TaskAssigneeInfo[];\r
  allAssigneeIds: string[];\r
  primaryDisplayName: string;\r
}\r
\r
/**\r
 * Single Source of Truth giải quyết danh sách người thực hiện của một task (HR-3)\r
 * Tương thích ngược tuyệt đối với assignedTo và metadata.assignees cũ\r
 */\r
export function resolveTaskAssignees(\r
  task: any,\r
  users: any[] = []\r
): ResolvedTaskAssignees {\r
  if (!task) {\r
    return {\r
      activeAssignees: [],\r
      owner: null,\r
      contributors: [],\r
      reviewers: [],\r
      watchers: [],\r
      unassignedHistory: [],\r
      allAssigneeIds: [],\r
      primaryDisplayName: 'Chưa giao'\r
    };\r
  }\r
\r
  const rawAssignees: any[] = Array.isArray(task.assignees) ? task.assignees : [];\r
  const mappedList: TaskAssigneeInfo[] = [];\r
\r
  if (rawAssignees.length > 0) {\r
    for (const a of rawAssignees) {\r
      const uData = a.user || users.find(u => u && (u.id === a.userId || u.staffCode === a.userId));\r
      const resolved = resolveAssigneeLabel(uData || a.userId, users);\r
      const isUnassigned = Boolean(a.unassignedAt);\r
      mappedList.push({\r
        id: a.id || \`ta_\${a.userId}_\${a.taskId || ''}\`,\r
        taskId: a.taskId || task.id || '',\r
        userId: a.userId || resolved.id,\r
        role: (a.role as any) || 'CONTRIBUTOR',\r
        allocationPercent: a.allocationPercent !== undefined && a.allocationPercent !== null ? Number(a.allocationPercent) : 100,\r
        assignedAt: a.assignedAt,\r
        unassignedAt: a.unassignedAt,\r
        unassignReason: a.unassignReason,\r
        user: uData,\r
        displayName: resolved.displayName,\r
        staffCode: resolved.staffCode,\r
        fullName: resolved.fullName,\r
        avatar: resolved.avatar,\r
        isActive: !isUnassigned\r
      });\r
    }\r
  } else {\r
    // Fallback từ task.assignedTo / metadata.assignees cũ (legacy compatibility)\r
    const primaryIdOrName = task.assignedTo || task.assigneeId || task.assignee;\r
    if (primaryIdOrName) {\r
      const resolved = resolveAssigneeLabel(primaryIdOrName, users);\r
      mappedList.push({\r
        id: \`legacy_\${resolved.id}\`,\r
        taskId: task.id || '',\r
        userId: resolved.id,\r
        role: 'OWNER',\r
        allocationPercent: 100,\r
        assignedAt: task.createdAt,\r
        unassignedAt: null,\r
        unassignReason: null,\r
        displayName: resolved.displayName,\r
        staffCode: resolved.staffCode,\r
        fullName: resolved.fullName,\r
        avatar: resolved.avatar,\r
        isActive: true\r
      });\r
    }\r
\r
    let metaAssignees: any[] = [];\r
    try {\r
      if (typeof task.metadata === 'string') {\r
        const parsed = JSON.parse(task.metadata);\r
        if (Array.isArray(parsed?.assignees)) metaAssignees = parsed.assignees;\r
      } else if (Array.isArray(task.metadata?.assignees)) {\r
        metaAssignees = task.metadata.assignees;\r
      }\r
    } catch (e) {}\r
\r
    for (const mItem of metaAssignees) {\r
      const resolved = resolveAssigneeLabel(mItem, users);\r
      if (!mappedList.some(item => item.userId === resolved.id)) {\r
        mappedList.push({\r
          id: \`meta_\${resolved.id}\`,\r
          taskId: task.id || '',\r
          userId: resolved.id,\r
          role: 'CONTRIBUTOR',\r
          allocationPercent: 100,\r
          assignedAt: task.createdAt,\r
          unassignedAt: null,\r
          unassignReason: null,\r
          displayName: resolved.displayName,\r
          staffCode: resolved.staffCode,\r
          fullName: resolved.fullName,\r
          avatar: resolved.avatar,\r
          isActive: true\r
        });\r
      }\r
    }\r
  }\r
\r
  const activeAssignees = mappedList.filter(a => a.isActive);\r
  const unassignedHistory = mappedList.filter(a => !a.isActive);\r
\r
  // Đảm bảo có đúng 1 OWNER đang hiệu lực\r
  let owner = activeAssignees.find(a => a.role === 'OWNER') || null;\r
  if (!owner && activeAssignees.length > 0) {\r
    owner = activeAssignees[0];\r
  }\r
\r
  const contributors = activeAssignees.filter(a => a.role === 'CONTRIBUTOR');\r
  const reviewers = activeAssignees.filter(a => a.role === 'REVIEWER');\r
  const watchers = activeAssignees.filter(a => a.role === 'WATCHER');\r
  const allAssigneeIds = activeAssignees.map(a => a.userId);\r
  const primaryDisplayName = owner ? owner.displayName : (activeAssignees[0]?.displayName || 'Chưa giao');\r
\r
  return {\r
    activeAssignees,\r
    owner,\r
    contributors,\r
    reviewers,\r
    watchers,\r
    unassignedHistory,\r
    allAssigneeIds,\r
    primaryDisplayName\r
  };\r
}\r
\r
/**\r
 * Tính toán số lượng task đang mở và phần trăm tải việc (workloadPercent) của nhân sự\r
 */\r
export function calculateUserWorkload(\r
  userId: string,\r
  allTasks: any[] = []\r
): { openTaskCount: number; workloadPercent: number; isOverloaded: boolean } {\r
  if (!userId) return { openTaskCount: 0, workloadPercent: 0, isOverloaded: false };\r
  const target = String(userId).toLowerCase().trim();\r
\r
  let count = 0;\r
  let totalAllocated = 0;\r
\r
  for (const t of allTasks || []) {\r
    const st = String(t.status || '').toLowerCase();\r
    if (st === 'done' || st === 'completed') continue;\r
\r
    const assignees = resolveTaskAssignees(t);\r
    const active = assignees.activeAssignees.find(a => \r
      String(a.userId).toLowerCase() === target || \r
      String(a.staffCode).toLowerCase() === target ||\r
      String(a.fullName).toLowerCase() === target\r
    );\r
\r
    if (active && (active.role === 'OWNER' || active.role === 'CONTRIBUTOR')) {\r
      count++;\r
      totalAllocated += (active.allocationPercent !== undefined ? active.allocationPercent : 100);\r
    }\r
  }\r
\r
  return {\r
    openTaskCount: count,\r
    workloadPercent: Math.round(totalAllocated),\r
    isOverloaded: totalAllocated > 100\r
  };\r
}\r
\r
// ── 4. HÀM TÍNH TOÁN TÀI CHÍNH & BÁO CÁO TOÀN HỆ THỐNG ──────────────────\r
export interface ProjectFinanceCalculation {\r
  contractValue: number;\r
  paidAmount: number;\r
  receivableAmount: number;\r
  estimatedCost: number | null;\r
  actualCost: number;\r
  grossProfit: number;\r
  profitMarginPercent: number;\r
  isEstimated?: boolean;\r
  missingData?: boolean;\r
}\r
\r
export function calculateProjectFinance(project: any): ProjectFinanceCalculation {\r
  if (!project) {\r
    return {\r
      contractValue: 0,\r
      paidAmount: 0,\r
      receivableAmount: 0,\r
      estimatedCost: null,\r
      actualCost: 0,\r
      grossProfit: 0,\r
      profitMarginPercent: 0,\r
      missingData: true\r
    };\r
  }\r
\r
  // 1. Tổng giá trị hợp đồng (không dùng fallback diện tích * 3.5tr)\r
  const rawContract = project.contractValue ?? project.totalContractValue ?? project.budget ?? null;\r
  const contractValue = rawContract !== null && !isNaN(Number(rawContract))\r
    ? Number(rawContract)\r
    : 0;\r
\r
  // 2. Tiền đã thực thu từ paymentSchedule / paymentMilestones\r
  let paidAmount = 0;\r
  const milestones = project.paymentSchedule || project.paymentMilestones;\r
  if (Array.isArray(milestones) && milestones.length > 0) {\r
    paidAmount = milestones.reduce((sum: number, m: any) => {\r
      const isPaid = m.status === 'paid' || Boolean(m.paidAt) || m.isPaid;\r
      return isPaid ? sum + (Number(m.amount) || 0) : sum;\r
    }, 0);\r
  } else {\r
    paidAmount = Number(\r
      project.paidAmount ?? \r
      project.collectedRevenue ?? \r
      project.collectedDesignAmount ?? \r
      0\r
    );\r
  }\r
\r
  // 3. Công nợ phải thu\r
  const receivableAmount = Math.max(0, contractValue - paidAmount);\r
\r
  // 4. Chi phí dự toán BOQ (nếu chưa có thì trả null, không bịa contractValue * 0.62)\r
  const rawEstimatedCost = project.estimatedCost ?? project.totalFactoryCost ?? project.cost ?? null;\r
  const estimatedCost = rawEstimatedCost !== null && !isNaN(Number(rawEstimatedCost))\r
    ? Number(rawEstimatedCost)\r
    : null;\r
\r
  // 5. Chi phí thực tế đã ghi nhận (fallback sang estimatedCost nếu có)\r
  const rawActualCost = project.actualCost ?? project.expenses ?? null;\r
  const actualCost = rawActualCost !== null && !isNaN(Number(rawActualCost))\r
    ? Number(rawActualCost)\r
    : (estimatedCost || 0);\r
\r
  // 6. Lợi nhuận gộp & tỷ suất\r
  const grossProfit = contractValue - actualCost;\r
  const profitMarginPercent = contractValue > 0 ? Math.round((grossProfit / contractValue) * 100) : 0;\r
\r
  return {\r
    contractValue,\r
    paidAmount,\r
    receivableAmount,\r
    estimatedCost,\r
    actualCost,\r
    grossProfit,\r
    profitMarginPercent,\r
    isEstimated: estimatedCost === null,\r
    missingData: contractValue === 0 && estimatedCost === null\r
  };\r
}\r
\r
export interface EmployeeSalaryCalculation {\r
  baseSalary: number;\r
  allowance: number;\r
  standardWorkDays: number;\r
  actualWorkDays: number;\r
  overtimeHours: number;\r
  kpiBonus: number;\r
  dailyWage: number;\r
  hourlyWage: number;\r
  otPay: number;\r
  totalSalaryPayable: number;\r
  missingData?: boolean;\r
}\r
\r
/**\r
 * Tính toán lương, công nhật, tăng ca và tổng thực nhận theo chuẩn Midar HRM Hub\r
 * Loại bỏ hoàn toàn fallback 15tr, 1.5tr. Nếu chưa có lương -> trả missingData: true\r
 */\r
export function calculateEmployeeSalary(user: any): EmployeeSalaryCalculation {\r
  const rawBase = user?.baseSalary ?? user?.hrm?.baseSalary ?? user?.employments?.[0]?.baseSalary ?? null;\r
  const rawAllowance = user?.allowance ?? user?.employments?.[0]?.fixedAllowance ?? null;\r
\r
  if (rawBase === null || rawBase === undefined || Number(rawBase) <= 0) {\r
    return {\r
      baseSalary: 0,\r
      allowance: Number(rawAllowance || 0),\r
      standardWorkDays: Number(user?.standardWorkDays ?? 26),\r
      actualWorkDays: Number(user?.actualWorkDays ?? user?.workDays ?? 0),\r
      overtimeHours: Number(user?.overtimeHours ?? user?.otHours ?? 0),\r
      kpiBonus: Number(user?.kpiBonus ?? user?.bonus ?? 0),\r
      dailyWage: 0,\r
      hourlyWage: 0,\r
      otPay: 0,\r
      totalSalaryPayable: 0,\r
      missingData: true\r
    };\r
  }\r
\r
  const baseSalary = Number(rawBase);\r
  const allowance = Math.max(0, Number(rawAllowance || 0));\r
  const standardWorkDays = Math.max(1, Number(user?.standardWorkDays ?? 26));\r
  const actualWorkDays = Math.max(0, Number(user?.actualWorkDays ?? user?.workDays ?? standardWorkDays));\r
  const overtimeHours = Math.max(0, Number(user?.overtimeHours ?? user?.otHours ?? 0));\r
  const kpiBonus = Math.max(0, Number(user?.kpiBonus ?? user?.bonus ?? 0));\r
\r
  const dailyWage = (baseSalary + allowance) / standardWorkDays;\r
  const hourlyWage = dailyWage / 8;\r
  const otPay = Math.round(overtimeHours * hourlyWage * 1.5);\r
  const grossPay = dailyWage * actualWorkDays;\r
  const totalSalaryPayable = Math.max(0, Math.round(grossPay + otPay + kpiBonus));\r
\r
  return {\r
    baseSalary,\r
    allowance,\r
    standardWorkDays,\r
    actualWorkDays,\r
    overtimeHours,\r
    kpiBonus,\r
    dailyWage: Math.round(dailyWage),\r
    hourlyWage: Math.round(hourlyWage),\r
    otPay,\r
    totalSalaryPayable,\r
    missingData: false\r
  };\r
}\r
\r
export interface UserProjectAllocationItem {\r
  projectId: string;\r
  projectCode: string;\r
  projectName: string;\r
  percent: number;\r
  allocatedCost: number;\r
}\r
\r
/**\r
 * Tính toán tỷ trọng % tham gia và chi phí lương phân bổ vào từng dự án của nhân sự\r
 */\r
export function calculateUserProjectAllocations(\r
  user: any,\r
  projects: any[] = [],\r
  allTasks: any[] = []\r
): UserProjectAllocationItem[] {\r
  const salary = calculateEmployeeSalary(user);\r
  const resolved = resolveAssigneeLabel(user);\r
  const userId = String(user?.id || user?._id || resolved.id || '').trim().toLowerCase();\r
  const userName = (user?.fullName || user?.name || resolved.fullName || '').trim().toLowerCase();\r
  const staffCode = String(resolved.staffCode || '').trim().toLowerCase();\r
\r
  const activeProjects = (projects || []).filter(p => !p.isDeleted && p.status !== 'completed' && p.status !== 'done');\r
  if (activeProjects.length === 0) return [];\r
\r
  const projectScores: Record<string, { project: any; taskCount: number; isManager: boolean }> = {};\r
\r
  activeProjects.forEach(p => {\r
    const mgr = String(p.manager || p.assignedTo || '').trim().toLowerCase();\r
    const lead = String(p.lead || '').trim().toLowerCase();\r
    const isMgr = Boolean(\r
      (userId && (mgr === userId || lead === userId)) ||\r
      (staffCode && (mgr === staffCode || lead === staffCode || mgr.startsWith(\`\${staffCode} \`))) ||\r
      (userName && (mgr === userName || lead === userName))\r
    );\r
\r
    projectScores[p.id] = { project: p, taskCount: 0, isManager: isMgr };\r
  });\r
\r
  (allTasks || []).forEach(t => {\r
    if (!projectScores[t.projectId]) return;\r
    const resolvedAssignees = resolveTaskAssignees(t);\r
    const isAssigned = resolvedAssignees.activeAssignees.some(a => {\r
      const aId = String(a.userId || a.id || '').toLowerCase();\r
      const aName = String(a.fullName || a.displayName || '').toLowerCase();\r
      const aCode = String(a.staffCode || '').toLowerCase();\r
      return (userId && aId === userId) || (userName && aName.includes(userName)) || (staffCode && aCode === staffCode);\r
    });\r
    if (isAssigned) {\r
      projectScores[t.projectId].taskCount++;\r
    }\r
  });\r
\r
  const eligible = Object.values(projectScores).filter(item => item.taskCount > 0 || item.isManager);\r
  if (eligible.length === 0) return [];\r
\r
  const totalWeight = eligible.reduce((acc, item) => acc + (item.taskCount > 0 ? item.taskCount * 10 : 20), 0);\r
\r
  let accumulatedPercent = 0;\r
  return eligible.map((item, index) => {\r
    const weight = item.taskCount > 0 ? item.taskCount * 10 : 20;\r
    // Đảm bảo tổng làm tròn không vượt quá 100%\r
    let percent = totalWeight > 0 ? Math.round((weight / totalWeight) * 100) : 0;\r
    if (index === eligible.length - 1 && eligible.length > 0) {\r
      percent = Math.max(0, 100 - accumulatedPercent);\r
    } else {\r
      accumulatedPercent += percent;\r
    }\r
    const allocatedCost = Math.round(salary.totalSalaryPayable * (percent / 100));\r
    return {\r
      projectId: item.project.id,\r
      projectCode: item.project.code || '',\r
      projectName: item.project.name || item.project.title || 'Dự án',\r
      percent,\r
      allocatedCost\r
    };\r
  }).sort((a, b) => b.percent - a.percent);\r
}\r
\r
export interface PortfolioAnalyticsSummary {\r
  totalProjects: number;\r
  activeProjectsCount: number;\r
  pendingProjectsCount: number;\r
  completedProjectsCount: number;\r
  pausedProjectsCount: number;\r
  projectsWithContractValueCount: number;\r
  totalContractValue: number;\r
  totalCollectedRevenue: number;\r
  totalReceivable: number;\r
  totalActualCost: number | null;\r
  totalGrossProfit: number | null;\r
  overallMarginPercent: number | null;\r
  // Quỹ lương & Chi phí hợp nhất\r
  totalMaterialBoqCost: number | null;\r
  totalMonthlyPayroll: number | null;\r
  totalAllocatedLaborCost: number | null;\r
  totalCombinedCost: number | null;\r
  hasMaterialCostData: boolean;\r
  hasLaborCostData: boolean;\r
  missingCostData: boolean;\r
}\r
\r
export function calculatePortfolioAnalytics(\r
  projects: any[] = [],\r
  users: any[] = [],\r
  payrollSummary?: { totalMonthlyPayroll?: number; totalAllocatedLaborCost?: number }\r
): PortfolioAnalyticsSummary {\r
  const safeProjects = Array.isArray(projects) ? projects.filter(p => !p.isDeleted) : [];\r
\r
  let activeCount = 0;\r
  let pendingCount = 0;\r
  let completedCount = 0;\r
  let pausedCount = 0;\r
  let projectsWithContractValueCount = 0;\r
\r
  let totalContractValue = 0;\r
  let totalCollectedRevenue = 0;\r
  let totalReceivable = 0;\r
  let rawMaterialCostSum = 0;\r
  let hasMaterialCostData = false;\r
\r
  safeProjects.forEach(p => {\r
    const s = String(p.status || 'pending').toLowerCase().trim();\r
    if (s === 'active' || s === 'in_progress' || s === 'doing' || s === 'urgent' || s === 'đang chạy' || s === 'dang chay' || s === 'ưu tiên' || s === 'uu tien') {\r
      activeCount++;\r
    } else if (s === 'completed' || s === 'done' || s === 'handed_over' || s === 'delivered' || s === 'hoàn thành' || s === 'hoan thanh' || s === 'bàn giao' || s === 'đã bàn giao') {\r
      completedCount++;\r
    } else if (s === 'paused' || s === 'tạm dừng' || s === 'tam dung' || s === 'tam_dung') {\r
      pausedCount++;\r
    } else {\r
      pendingCount++;\r
    }\r
\r
    const fin = calculateProjectFinance(p);\r
    if (fin.contractValue > 0) {\r
      projectsWithContractValueCount++;\r
    }\r
    totalContractValue += fin.contractValue;\r
    totalCollectedRevenue += fin.paidAmount;\r
    totalReceivable += fin.receivableAmount;\r
    if (fin.actualCost > 0 || (p.estimatedCost !== null && p.estimatedCost !== undefined) || (p.actualCost !== null && p.actualCost !== undefined)) {\r
      hasMaterialCostData = true;\r
      rawMaterialCostSum += fin.actualCost;\r
    }\r
  });\r
\r
  // Quỹ lương: CHỈ ghi nhận khi có kỳ lương thật từ server (đã LOCKED hoặc PAID hoặc CALCULATED > 0)\r
  // Tuyệt đối không fallback cộng dồn lương dự tính từ User profile khi chưa chạy kỳ lương!\r
  let hasLaborCostData = false;\r
  let totalMonthlyPayroll: number | null = null;\r
  let totalAllocatedLaborCost: number | null = null;\r
\r
  if (payrollSummary && typeof payrollSummary.totalAllocatedLaborCost === 'number' && payrollSummary.totalAllocatedLaborCost > 0) {\r
    hasLaborCostData = true;\r
    totalMonthlyPayroll = payrollSummary.totalMonthlyPayroll ?? payrollSummary.totalAllocatedLaborCost;\r
    totalAllocatedLaborCost = payrollSummary.totalAllocatedLaborCost;\r
  }\r
\r
  const totalMaterialBoqCost = hasMaterialCostData ? rawMaterialCostSum : null;\r
\r
  // Tổng chi phí hợp nhất: chỉ tính khi có ít nhất một trong 2 nguồn chi phí thật\r
  const hasAnyCost = hasMaterialCostData || hasLaborCostData;\r
  const missingCostData = !hasMaterialCostData || !hasLaborCostData; // Thiếu 1 trong 2 hoặc cả hai\r
\r
  let totalCombinedCost: number | null = null;\r
  let totalGrossProfit: number | null = null;\r
  let overallMarginPercent: number | null = null;\r
\r
  if (hasAnyCost) {\r
    totalCombinedCost = (totalMaterialBoqCost || 0) + (totalAllocatedLaborCost || 0);\r
    // Nếu thiếu cả 2 hoặc thiếu dữ liệu chi phí thì không tính lợi nhuận gộp giả tạo 99%\r
    if (!missingCostData) {\r
      totalGrossProfit = totalContractValue - totalCombinedCost;\r
      overallMarginPercent = totalContractValue > 0 \r
        ? Math.round((totalGrossProfit / totalContractValue) * 100) \r
        : 0;\r
    }\r
  }\r
\r
  return {\r
    totalProjects: safeProjects.length,\r
    activeProjectsCount: activeCount,\r
    pendingProjectsCount: pendingCount + pausedCount, // Gộp cả Chờ xử lý và Tạm dừng cho thẻ KPI "Chờ duyệt / Tạm dừng"\r
    completedProjectsCount: completedCount,\r
    pausedProjectsCount: pausedCount,\r
    projectsWithContractValueCount,\r
    totalContractValue,\r
    totalCollectedRevenue,\r
    totalReceivable,\r
    totalActualCost: totalCombinedCost,\r
    totalGrossProfit,\r
    overallMarginPercent,\r
    totalMaterialBoqCost,\r
    totalMonthlyPayroll,\r
    totalAllocatedLaborCost,\r
    totalCombinedCost,\r
    hasMaterialCostData,\r
    hasLaborCostData,\r
    missingCostData\r
  };\r
}\r
\r
/**\r
 * Định dạng tiền tệ VNĐ chuẩn hệ thống Midar: e.g. "15.000.000 ₫"\r
 */\r
export function formatVND(amount: number): string {\r
  return new Intl.NumberFormat('vi-VN', {\r
    style: 'currency',\r
    currency: 'VND',\r
    maximumFractionDigits: 0\r
  }).format(Number(amount) || 0);\r
}\r
\r
/**\r
 * Định dạng chuỗi tiền tệ khi gõ vào ô input (VD: "12000000" -> "12.000.000", "12tr" -> "12.000.000")\r
 * Sử dụng dấu chấm phân cách hàng nghìn chuẩn vi-VN.\r
 */\r
export function formatCurrencyInput(val: string | number | null | undefined): string {\r
  if (val === null || val === undefined || val === '') return '';\r
  const str = String(val).trim().toLowerCase();\r
  if (str.endsWith('tr') || str.endsWith('m') || str.includes('triệu') || str.includes('trieu')) {\r
    const numPart = parseFloat(str.replace(/[^0-9.]/g, ''));\r
    if (!isNaN(numPart)) return Number(Math.round(numPart * 1000000)).toLocaleString('vi-VN');\r
  }\r
  if (str.endsWith('k') || str.includes('nghìn') || str.includes('ngan')) {\r
    const numPart = parseFloat(str.replace(/[^0-9.]/g, ''));\r
    if (!isNaN(numPart)) return Number(Math.round(numPart * 1000)).toLocaleString('vi-VN');\r
  }\r
  const raw = str.replace(/\\D/g, '');\r
  if (!raw) return '';\r
  return Number(raw).toLocaleString('vi-VN');\r
}\r
\r
/**\r
 * Chuyển chuỗi tiền tệ phân cách bằng chấm về số nguyên number để lưu DB hoặc tính toán (VD: "12.000.000" -> 12000000, "12tr" -> 12000000)\r
 */\r
export function parseCurrencyInput(val: string | number | null | undefined): number | null {\r
  if (val === null || val === undefined || val === '') return null;\r
  if (typeof val === 'number') return isNaN(val) ? null : val;\r
  const str = String(val).trim().toLowerCase();\r
  if (str.endsWith('tr') || str.endsWith('m') || str.includes('triệu') || str.includes('trieu')) {\r
    const numPart = parseFloat(str.replace(/[^0-9.]/g, ''));\r
    if (!isNaN(numPart)) return Math.round(numPart * 1000000);\r
  }\r
  if (str.endsWith('k') || str.includes('nghìn') || str.includes('ngan')) {\r
    const numPart = parseFloat(str.replace(/[^0-9.]/g, ''));\r
    if (!isNaN(numPart)) return Math.round(numPart * 1000);\r
  }\r
  const raw = str.replace(/\\D/g, '');\r
  if (!raw) return null;\r
  const num = Number(raw);\r
  return isNaN(num) ? null : num;\r
}\r
\r
export type VariableOwner = 'hoso' | 'baogia' | 'hopdong' | 'nas';\r
\r
export interface SystemVariableDefinition {\r
  key: string;\r
  token?: string;\r
  category: string;\r
  type: string;\r
  label?: string;\r
  description: string;\r
  owner?: VariableOwner;\r
}\r
\r
export type ProjectVariableItem = SystemVariableDefinition;\r
\r
export const ALL_SYSTEM_VARIABLES: SystemVariableDefinition[] = [\r
  // ── ĐỊNH DANH DỰ ÁN (Hồ sơ) ──────────────────────────────\r
  { key: 'projectId', category: 'Định danh', type: 'string (UUID)', description: 'ID định danh nội bộ hệ thống', owner: 'hoso' },\r
  { key: 'projectCode', token: '{MA_DU_AN}', category: 'Định danh', type: 'string', description: 'Mã dự án chuẩn hóa (Ví dụ: MA2621)', owner: 'hoso' },\r
  { key: 'projectName', token: '{TEN_DU_AN}', category: 'Định danh', type: 'string', description: 'Tên thương mại công trình (Ví dụ: HNA.HOUSE)', owner: 'hoso' },\r
  { key: 'midarWpId', category: 'Định danh', type: 'string?', description: 'Mã ID liên kết tài khoản WordPress/SSO', owner: 'hoso' },\r
\r
  // ── DỰ ÁN: HỒ SƠ (QUOTE-1 SSOT DUY NHẤT) ─────────────────\r
  { key: 'briefLoaiCongTrinh', token: '{LOAI_CONG_TRINH}', category: 'Dự án: Hồ sơ', type: 'string', description: 'Loại công trình chuẩn hóa: Nhà phố | Biệt thự | Chung cư | Văn phòng | Thương mại | F&B | Retail', owner: 'hoso' },\r
  { key: 'briefPhamViThietKe', token: '{PHAM_VI_THIET_KE}', category: 'Dự án: Hồ sơ', type: 'boolean', description: 'Phạm vi có bao gồm thiết kế (mặc định bật)', owner: 'hoso' },\r
  { key: 'briefPhamViThiCong', token: '{PHAM_VI_THI_CONG}', category: 'Dự án: Hồ sơ', type: 'boolean', description: 'Phạm vi có bao gồm thi công trọn gói', owner: 'hoso' },\r
  { key: 'briefKhuVucThiCong', token: '{KHU_VUC_THI_CONG}', category: 'Dự án: Hồ sơ', type: 'string', description: 'Tên 35 khu vực thi công chuẩn hóa khớp bảng giá', owner: 'hoso' },\r
  { key: 'briefTongSanXayDung', token: '{DIEN_TICH_SAN_TONG}', category: 'Dự án: Hồ sơ', type: 'number (m²)', description: 'Tổng diện tích sàn quy mô các tầng suy ra từ Hồ sơ dự án', owner: 'hoso' },\r
  { key: 'briefSoTang', token: '{SO_TANG_TONG}', category: 'Dự án: Hồ sơ', type: 'number', description: 'Số tầng cao chính suy ra từ danh sách tầng', owner: 'hoso' },\r
  { key: 'briefSanVuon', token: '{DIEN_TICH_SAN_VUON}', category: 'Dự án: Hồ sơ', type: 'number (m²)', description: 'Diện tích sân vườn cảnh quan (m²)', owner: 'hoso' },\r
\r
  // ── PHÂN LOẠI ──────────────────────────────\r
  { key: 'buildingType', category: 'Phân loại', type: 'string', description: 'Loại công trình (tương thích ngược)', owner: 'hoso' },\r
  { key: 'serviceScope', token: '{PHAM_VI_DICH_VU}', category: 'Phân loại', type: '"design" | "build" | "both"', description: 'Phạm vi hợp đồng: Thiết kế | Thi công | Cả hai', owner: 'hopdong' },\r
\r
  // ── KHÁCH HÀNG ─────────────────────────────\r
  { key: 'clientName', token: '{TEN_KHACH_HANG}', category: 'Khách hàng', type: 'string', description: 'Họ và tên chủ đầu tư / đại diện pháp lý', owner: 'hoso' },\r
  { key: 'clientTitle', token: '{DANH_XUNG}', category: 'Khách hàng', type: 'string', description: 'Danh xưng kính gửi: Mr | Mrs | Ms | Anh | Chị', owner: 'hoso' },\r
  { key: 'clientPhone', token: '{SDT_KHACH_HANG}', category: 'Khách hàng', type: 'string', description: 'Số điện thoại liên lạc chính của chủ đầu tư', owner: 'hoso' },\r
  { key: 'clientEmail', token: '{EMAIL_KHACH_HANG}', category: 'Khách hàng', type: 'string', description: 'Hòm thư điện tử nhận thông báo & hồ sơ thiết kế', owner: 'hoso' },\r
\r
  // ── ĐỊA ĐIỂM ───────────────────────────────\r
  { key: 'province', token: '{TINH_THANH}', category: 'Địa điểm', type: 'string', description: 'Tên Tỉnh / Thành phố nơi triển khai công trình', owner: 'hoso' },\r
  { key: 'provinceCode', token: '{MA_TINH}', category: 'Địa điểm', type: 'string', description: 'Mã tỉnh 2 chữ cái dùng cho thư mục NAS (HN, SG, DN...)', owner: 'nas' },\r
  { key: 'address', token: '{DIA_CHI}', category: 'Địa điểm', type: 'string', description: 'Địa chỉ xây dựng công trình chi tiết', owner: 'hoso' },\r
  { key: 'addressFull', token: '{DIA_CHI_CONG_TRINH}', category: 'Địa điểm', type: 'string', description: 'Địa chỉ đầy đủ công trình kèm tỉnh/thành', owner: 'hoso' },\r
\r
  // ── THỜI GIAN ──────────────────────────────\r
  { key: 'startDate', token: '{NGAY_BAT_DAU}', category: 'Thời gian', type: 'ISO date', description: 'Ngày bắt đầu triển khai dự án', owner: 'hoso' },\r
  { key: 'durationDays', token: '{THOI_LUONG_NGAY}', category: 'Thời gian', type: 'number', description: 'Tổng thời lượng cam kết hoàn thành theo ngày làm việc (trừ T7, CN)', owner: 'hoso' },\r
  { key: 'estimatedEndDate', token: '{NGAY_KET_THUC_DU_KIEN}', category: 'Thời gian', type: 'ISO date', description: 'Thời điểm bàn giao và nghiệm thu dự kiến', owner: 'hoso' },\r
  { key: 'contractIssueDateText', token: '{NGAY_PHAT_HANH}', category: 'Thời gian', type: 'string', description: 'Ngày phát hành hợp đồng ("ngày DD tháng MM năm YYYY"), tự điền khi phát hành', owner: 'hopdong' },\r
\r
  // ── TÀI CHÍNH DỰ ÁN ────────────────────────\r
  { key: 'contractValue', token: '{GIA_TRI_HOP_DONG}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Tổng giá trị hợp đồng thiết kế & thi công chính thức', owner: 'hopdong' },\r
  { key: 'contractTotalFormal', token: '{TONG_GIA_TRI}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Tổng giá trị hợp đồng bằng số và bằng chữ', owner: 'hopdong' },\r
  { key: 'contractScopeLabel', token: '{PHAM_VI_HOP_DONG}', category: 'Tài chính', type: 'string', description: 'Phạm vi hợp đồng (Thiết kế | Thi công)', owner: 'hopdong' },\r
  { key: 'contractVersionLabel', token: '{SO_PHIEN_BAN_HOP_DONG}', category: 'Tài chính', type: 'string', description: 'Số phiên bản hợp đồng (VD: v1, v2)', owner: 'hopdong' },\r
  { key: 'contractMilestonesTable', token: '{BANG_DOT_THANH_TOAN}', category: 'Tài chính', type: 'HTML Table', description: 'Bảng HTML chi tiết các đợt thanh toán của hợp đồng', owner: 'hopdong' },\r
  { key: 'contractAmountWords', token: '{TIEN_BANG_CHU}', category: 'Tài chính', type: 'string', description: 'Giá trị hợp đồng bằng chữ tiếng Việt chuẩn', owner: 'hopdong' },\r
  { key: 'paidAmount', token: '{DA_THU_TIEN}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Tổng số tiền khách hàng đã thực tế thanh toán', owner: 'hopdong' },\r
  { key: 'receivableAmount', token: '{CONG_NO_PHAI_THU}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Số tiền công nợ còn lại cần thu khách hàng (contractValue - paidAmount)', owner: 'hopdong' },\r
  { key: 'estimatedCost', token: '{CHI_PHI_DU_TOAN}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Giá vốn và chi phí dự toán BOQ công trình (totalFactoryCost)', owner: 'baogia' },\r
  { key: 'actualCost', token: '{CHI_PHI_THUC_TE}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Chi phí đã ghi nhận giải ngân thực tế (vật tư, nhân công, thầu phụ)', owner: 'hopdong' },\r
  { key: 'grossProfit', token: '{LOI_NHUAN_GOP}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Lợi nhuận gộp sau chi phí (contractValue - actualCost)', owner: 'hopdong' },\r
  { key: 'profitMarginPercent', token: '{TY_SUAT_LOI_NHUAN}', category: 'Tài chính', type: 'number (%)', description: 'Tỷ suất biên độ lợi nhuận gộp thực tế (%)', owner: 'hopdong' },\r
  { key: 'totalContractValue', category: 'Tài chính', type: 'number (VNĐ)', description: 'Tổng giá trị hợp đồng danh nghĩa', owner: 'hopdong' },\r
\r
  // ── BÁO GIÁ THIẾT KẾ & THI CÔNG ─────────────\r
  { key: 'quoteMin', token: '{BAO_GIA_TAM_TINH_MIN}', category: 'Báo giá', type: 'number (VNĐ)', description: 'Giá trị tạm tính mức tối thiểu từ Engine báo giá', owner: 'baogia' },\r
  { key: 'quoteMax', token: '{BAO_GIA_TAM_TINH_MAX}', category: 'Báo giá', type: 'number (VNĐ)', description: 'Giá trị tạm tính mức tối đa từ Engine báo giá', owner: 'baogia' },\r
  { key: 'quotePriceListVer', token: '{PHIEN_BAN_BANG_GIA}', category: 'Báo giá', type: 'number', description: 'Phiên bản bảng giá áp dụng cho báo giá này', owner: 'baogia' },\r
  { key: 'giaChotThietKe', token: '{GIA_CHOT_THIET_KE}', category: 'Báo giá', type: 'number (VNĐ)', description: 'Giá chốt chính thức của báo giá Thiết kế hiện hành', owner: 'baogia' },\r
  { key: 'giaChotThiCong', token: '{GIA_CHOT_THI_CONG}', category: 'Báo giá', type: 'number (VNĐ)', description: 'Giá chốt chính thức của báo giá Thi công hiện hành', owner: 'baogia' },\r
  { key: 'designQuoteVersion', token: '{PHIEN_BAN_BAO_GIA_THIET_KE}', category: 'Báo giá', type: 'string', description: 'Số phiên bản báo giá Thiết kế đang hiệu lực (VD: v2)', owner: 'baogia' },\r
  { key: 'constructionQuoteVersion', token: '{PHIEN_BAN_BAO_GIA_THI_CONG}', category: 'Báo giá', type: 'string', description: 'Số phiên bản báo giá Thi công đang hiệu lực (VD: v1)', owner: 'baogia' },\r
  { key: 'contractDesignValue', token: '{GIA_TRI_THIET_KE}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Giá trị hợp đồng phần gói thiết kế', owner: 'hopdong' },\r
  { key: 'contractBuildValue', token: '{GIA_TRI_THI_CONG}', category: 'Tài chính', type: 'number (VNĐ)', description: 'Giá trị hợp đồng phần gói thi công xây dựng', owner: 'hopdong' },\r
  { key: 'collectedDesignAmount', category: 'Tài chính', type: 'number (VNĐ)', description: 'Số tiền đã thực thu của phần thiết kế', owner: 'hopdong' },\r
  { key: 'collectedBuildAmount', category: 'Tài chính', type: 'number (VNĐ)', description: 'Số tiền đã thực thu của phần thi công', owner: 'hopdong' },\r
  { key: 'paymentSchedule', category: 'Tài chính', type: 'PaymentSchedule[]', description: 'Bảng tiến độ các đợt thanh toán theo điều khoản hợp đồng', owner: 'hopdong' },\r
\r
  // ── BÁO CÁO TOÀN HỆ THỐNG ─────────────────\r
  { key: 'totalProjects', category: 'Báo cáo', type: 'number', description: 'Tổng số công trình toàn hệ sinh thái Midar', owner: 'hoso' },\r
  { key: 'activeProjectsCount', category: 'Báo cáo', type: 'number', description: 'Số lượng công trình đang chạy / đang thi công thực tế', owner: 'hoso' },\r
  { key: 'pendingProjectsCount', category: 'Báo cáo', type: 'number', description: 'Số lượng công trình đang chờ duyệt hoặc xử lý hồ sơ', owner: 'hoso' },\r
  { key: 'completedProjectsCount', category: 'Báo cáo', type: 'number', description: 'Số lượng công trình đã hoàn thành và bàn giao', owner: 'hoso' },\r
  { key: 'totalCollectedRevenue', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng dòng tiền đã thực thu toàn hệ thống', owner: 'hopdong' },\r
  { key: 'totalReceivable', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng công nợ khách hàng còn phải thu toàn hệ thống', owner: 'hopdong' },\r
  { key: 'totalActualCost', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng chi phí thực tế đã ghi nhận toàn hệ thống', owner: 'hopdong' },\r
  { key: 'totalMaterialBoqCost', token: '{TONG_CHI_PHI_VAT_TU}', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng chi phí vật tư và thi công dự toán từ BOQ', owner: 'baogia' },\r
  { key: 'totalMonthlyPayroll', token: '{TONG_QUY_LUONG_THANG}', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng quỹ lương & phụ cấp toàn bộ nhân sự trong kỳ', owner: 'hopdong' },\r
  { key: 'totalAllocatedLaborCost', token: '{TONG_CHI_PHI_NHAN_SU}', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng chi phí nhân sự đã phân bổ vào các dự án', owner: 'hopdong' },\r
  { key: 'totalCombinedCost', token: '{TONG_CHI_PHI_HE_THONG}', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng chi phí hợp nhất = Chi phí vật tư/BOQ + Chi phí nhân sự', owner: 'hopdong' },\r
  { key: 'totalGrossProfit', category: 'Báo cáo', type: 'number (VNĐ)', description: 'Tổng lợi nhuận gộp toàn bộ các dự án (sau khi trừ chi phí hợp nhất)', owner: 'hopdong' },\r
  { key: 'overallMarginPercent', category: 'Báo cáo', type: 'number (%)', description: 'Biên độ lợi nhuận gộp trung bình toàn hệ sinh thái (%)', owner: 'hopdong' },\r
\r
  // ── NHÂN SỰ: HIỂN THỊ (HRM HUB) ─────────────\r
  { key: 'attendancePresenceStatus', token: '{TRANG_THAI_HIEN_DIEN}', category: 'Nhân sự: Hiển thị', type: 'enum', description: 'Trạng thái hiện diện hôm nay: IN_SHIFT | OFF_SHIFT | LATE | ON_LEAVE | ON_SITE', owner: 'hoso' },\r
  { key: 'pendingRequestsCount', token: '{SO_YEU_CAU_CHO}', category: 'Nhân sự: Hiển thị', type: 'number', description: 'Tổng số yêu cầu/hồ sơ đang chờ phê duyệt thuộc phạm vi thẩm quyền', owner: 'hoso' },\r
  { key: 'todayPresentCount', token: '{SO_NGUOI_VAO_CA}', category: 'Nhân sự: Hiển thị', type: 'number', description: 'Số nhân sự đã vào ca làm việc trong ngày hôm nay', owner: 'hoso' },\r
  { key: 'todayLateCount', token: '{SO_NGUOI_DI_MUON}', category: 'Nhân sự: Hiển thị', type: 'number', description: 'Số nhân sự đi muộn ghi nhận trong ngày hôm nay', owner: 'hoso' },\r
\r
  // ── NHÂN SỰ: VÒNG ĐỜI (HRM HUB) ────────────\r
  { key: 'userStatus', token: '{TRANG_THAI_NHAN_SU}', category: 'Nhân sự: Vòng đời', type: 'enum', description: 'Trạng thái nhân sự: INVITED | PENDING_APPROVAL | ACTIVE | SUSPENDED | OFFBOARDING | TERMINATED | REJECTED', owner: 'hoso' },\r
  { key: 'systemRole', token: '{VAI_TRO_HE_THONG}', category: 'Nhân sự: Vòng đời', type: 'enum', description: 'Vai trò hệ thống: ADMIN | HR_MANAGER | PROJECT_MANAGER | ACCOUNTANT | STAFF', owner: 'hoso' },\r
  { key: 'joinDate', token: '{NGAY_VAO_LAM}', category: 'Nhân sự: Vòng đời', type: 'date', description: 'Ngày bắt đầu hợp đồng đầu tiên của nhân sự', owner: 'hopdong' },\r
  { key: 'terminatedAt', token: '{NGAY_NGHI_VIEC}', category: 'Nhân sự: Vòng đời', type: 'date?', description: 'Ngày làm việc cuối cùng khi nhân sự nghỉ việc', owner: 'hopdong' },\r
\r
  // ── NHÂN SỰ: HỢP ĐỒNG & CHẾ ĐỘ ──────────────\r
  { key: 'employmentType', token: '{LOAI_LAO_DONG}', category: 'Nhân sự: Hợp đồng', type: 'enum', description: 'Loại lao động: OFFICIAL (Chính thức) | PROBATION (Thử việc) | COLLABORATOR (Cộng tác viên) | INTERN (Thực tập)', owner: 'hopdong' },\r
  { key: 'contractType', token: '{LOAI_HOP_DONG}', category: 'Nhân sự: Hợp đồng', type: 'enum', description: 'Loại hợp đồng lao động: Thử việc | Chính thức | Part-time | CTV | Thực tập (Alias của employmentType)', owner: 'hopdong' },\r
  { key: 'salaryType', token: '{HINH_THUC_TRA_LUONG}', category: 'Nhân sự: Hợp đồng', type: 'enum', description: 'Hình thức trả lương: Tháng | Ngày | Giờ', owner: 'hopdong' },\r
  { key: 'insuranceBaseSalary', token: '{LUONG_DONG_BH}', category: 'Nhân sự: Hợp đồng', type: 'number (VNĐ)', description: 'Mức lương cơ sở làm căn cứ đóng BHXH bắt buộc theo bảng kế toán', owner: 'hopdong' },\r
  { key: 'insuranceBasis', token: '{MUC_DONG_BAO_HIEM}', category: 'Nhân sự: Hợp đồng', type: 'number (VNĐ)', description: 'Mức lương cơ sở đóng bảo hiểm xã hội bắt buộc (Alias tương thích ngược của insuranceBaseSalary)', owner: 'hopdong' },\r
  { key: 'dependentsCount', token: '{SO_NGUOI_PHU_THUOC}', category: 'Nhân sự: Hợp đồng', type: 'number', description: 'Số người phụ thuộc đăng ký giảm trừ gia cảnh thuế TNCN', owner: 'hopdong' },\r
  { key: 'allowances', token: '{PHU_CAP}', category: 'Nhân sự: Hợp đồng', type: 'Allowance[]', description: 'Danh sách các khoản phụ cấp hàng tháng (ăn trưa, trách nhiệm, xăng xe...)', owner: 'hopdong' },\r
  { key: 'isSubjectToInsurance', token: '{TINH_BH_PHU_CAP}', category: 'Nhân sự: Hợp đồng', type: 'boolean', description: 'Cờ xác định phụ cấp có tính vào nền đóng BHXH hay không', owner: 'hopdong' },\r
\r
  // ── GIAO VIỆC & TẢI TRỌNG (KANBAN) ───────────\r
  { key: 'taskRole', token: '{VAI_TRO_TRONG_TASK}', category: 'Giao việc', type: 'enum', description: 'Vai trò trong công việc: OWNER | CONTRIBUTOR | REVIEWER | WATCHER', owner: 'hoso' },\r
  { key: 'openTaskCount', token: '{SO_TASK_DANG_MO}', category: 'Giao việc', type: 'number', description: 'Số lượng công việc đang mở (chưa hoàn thành) của nhân sự', owner: 'hoso' },\r
  { key: 'projectCount', token: '{SO_DU_AN_PHU_TRACH}', category: 'Giao việc', type: 'number', description: 'Số lượng dự án đang mở mà nhân sự phụ trách hoặc tham gia', owner: 'hoso' },\r
  { key: 'workloadPercent', token: '{TAI_CONG_VIEC}', category: 'Giao việc', type: 'number (%)', description: 'Tổng tải trọng công việc các task đang mở (%)', owner: 'hoso' },\r
\r
  // ── CHẤM CÔNG & NGHỈ PHÉP ───────────────────\r
  { key: 'presenceStatus', token: '{TRANG_THAI_HIEN_DIEN}', category: 'Chấm công', type: 'enum', description: 'Trạng thái hiện diện hôm nay theo giờ VN: IN_SHIFT | OFF_SHIFT | LATE | ON_LEAVE | ON_SITE | INCOMPLETE | NOT_CHECKED_IN', owner: 'hoso' },\r
  { key: 'workScheduleName', token: '{CA_LAM_VIEC}', category: 'Chấm công', type: 'string', description: 'Tên lịch làm việc / ca làm việc áp dụng', owner: 'hoso' },\r
  { key: 'lateMinutes', token: '{PHUT_DI_MUON}', category: 'Chấm công', type: 'number', description: 'Tổng số phút đi muộn trong kỳ chấm công', owner: 'hoso' },\r
  { key: 'lateCount', token: '{SO_LAN_DI_MUON}', category: 'Chấm công', type: 'number', description: 'Số lần đi muộn ghi nhận trong kỳ', owner: 'hoso' },\r
  { key: 'absentDays', token: '{NGAY_VANG_KHONG_PHEP}', category: 'Chấm công', type: 'number', description: 'Số ngày vắng mặt không có phép', owner: 'hoso' },\r
  { key: 'leaveDaysPaid', token: '{NGAY_NGHI_CO_LUONG}', category: 'Chấm công', type: 'number', description: 'Số ngày nghỉ phép có hưởng lương (phép năm, chế độ)', owner: 'hopdong' },\r
  { key: 'leaveDaysUnpaid', token: '{NGAY_NGHI_KHONG_LUONG}', category: 'Chấm công', type: 'number', description: 'Số ngày nghỉ việc riêng không hưởng lương', owner: 'hopdong' },\r
  { key: 'leaveBalance', token: '{PHEP_CON_LAI}', category: 'Chấm công', type: 'number', description: 'Số ngày phép năm còn lại trong niên độ', owner: 'hopdong' },\r
  { key: 'otHoursWeekday', token: '{GIO_OT_NGAY_THUONG}', category: 'Chấm công', type: 'number', description: 'Số giờ làm thêm / tăng ca ngày thường', owner: 'hopdong' },\r
  { key: 'otHoursWeeklyOff', token: '{GIO_OT_NGAY_NGHI}', category: 'Chấm công', type: 'number', description: 'Số giờ làm thêm / tăng ca ngày nghỉ hàng tuần (Chủ nhật)', owner: 'hopdong' },\r
  { key: 'otHoursHoliday', token: '{GIO_OT_LE}', category: 'Chấm công', type: 'number', description: 'Số giờ làm thêm / tăng ca ngày lễ Tết', owner: 'hopdong' },\r
\r
  // ── LƯƠNG & CHẾ ĐỘ MỞ RỘNG ───────────────────\r
  { key: 'baseSalary', token: '{LUONG_CO_BAN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Mức lương cơ bản tháng của nhân sự', owner: 'hopdong' },\r
  { key: 'allowance', token: '{PHU_CAP_CO_DINH}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Phụ cấp chức vụ, ăn trưa, xăng xe cố định hàng tháng', owner: 'hopdong' },\r
  { key: 'standardWorkingDays', token: '{NGAY_CONG_CHUAN_THANG}', category: 'Lương & Chế độ', type: 'number', description: 'Số ngày làm việc tiêu chuẩn trong tháng (24 hoặc 26 ngày theo thỏa thuận với kế toán)', owner: 'hopdong' },\r
  { key: 'standardWorkDays', token: '{NGAY_CONG_CHUAN}', category: 'Lương & Chế độ', type: 'number', description: 'Số ngày công tiêu chuẩn trong tháng (Alias của standardWorkingDays)', owner: 'hopdong' },\r
  { key: 'actualWorkDays', token: '{NGAY_CONG_THUC_TE}', category: 'Lương & Chế độ', type: 'number', description: 'Số ngày công thực tế chấm công trong kỳ từ HRM Hub', owner: 'hopdong' },\r
  { key: 'dailyWage', token: '{LUONG_NGAY}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tiền lương một ngày công = (Lương CB + Phụ cấp) / Ngày công chuẩn', owner: 'hopdong' },\r
  { key: 'hourlyWage', token: '{LUONG_GIO}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tiền lương một giờ công = Lương ngày / Giờ công tiêu chuẩn (8h)', owner: 'hopdong' },\r
  { key: 'overtimeHours', token: '{GIO_TANG_CA}', category: 'Lương & Chế độ', type: 'number', description: 'Tổng số giờ làm thêm / tăng ca (OT) ghi nhận trong tháng', owner: 'hopdong' },\r
  { key: 'otRateNormal', token: '{HE_SO_OT_THUONG}', category: 'Lương & Chế độ', type: 'number', description: 'Hệ số lương làm thêm giờ ngày làm việc bình thường (1.5)', owner: 'hopdong' },\r
  { key: 'otRateWeekend', token: '{HE_SO_OT_CUOI_TUAN}', category: 'Lương & Chế độ', type: 'number', description: 'Hệ số lương làm thêm giờ ngày nghỉ hàng tuần / Chủ nhật (2.0)', owner: 'hopdong' },\r
  { key: 'otRateHoliday', token: '{HE_SO_OT_LE}', category: 'Lương & Chế độ', type: 'number', description: 'Hệ số lương làm thêm giờ ngày lễ, Tết, ngày nghỉ có hưởng lương (3.0)', owner: 'hopdong' },\r
  { key: 'otPay', token: '{TIEN_TANG_CA}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tổng tiền làm thêm giờ theo hệ số ngày thường, ngày nghỉ, ngày lễ', owner: 'hopdong' },\r
  { key: 'kpiBonus', token: '{THUONG_KPI_DU_AN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Thưởng hiệu suất / hoàn thành tiến độ dự án', owner: 'hopdong' },\r
  { key: 'grossPay', token: '{TONG_THU_NHAP}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tổng thu nhập trước khi trích nộp bảo hiểm và thuế', owner: 'hopdong' },\r
  { key: 'employeeInsurance', token: '{BAO_HIEM_NLD}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Phần bảo hiểm xã hội, y tế, thất nghiệp người lao động đóng', owner: 'hopdong' },\r
  { key: 'employerInsurance', token: '{BAO_HIEM_DN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Phần bảo hiểm doanh nghiệp đóng', owner: 'hopdong' },\r
  { key: 'unionFeeEmployer', token: '{KPCD_DN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Kinh phí công đoàn (KPCĐ) phần doanh nghiệp đóng (2% quỹ lương tính BH)', owner: 'hopdong' },\r
  { key: 'taxableIncome', token: '{THU_NHAP_TINH_THUE}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Thu nhập chịu thuế sau khi trừ bảo hiểm và giảm trừ gia cảnh', owner: 'hopdong' },\r
  { key: 'personalIncomeTax', token: '{THUE_TNCN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Thuế thu nhập cá nhân tính theo biểu lũy tiến từng phần', owner: 'hopdong' },\r
  { key: 'taxMethod', token: '{PHUONG_PHAP_THUE}', category: 'Lương & Chế độ', type: 'enum', description: 'Phương pháp tính thuế TNCN theo loại lao động', owner: 'hopdong' },\r
  { key: 'salaryAdvances', token: '{TAM_UNG}', category: 'Lương & Chế độ', type: 'SalaryAdvance[]', description: 'Danh sách các khoản đề nghị tạm ứng lương trong kỳ', owner: 'hopdong' },\r
  { key: 'advanceDeduction', token: '{KHAU_TRU_TAM_UNG}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Khoản khấu trừ tạm ứng lương vào phiếu lương kỳ tính', owner: 'hopdong' },\r
  { key: 'netPay', token: '{LUONG_THUC_NHAN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tiền lương thực nhận sau khi trừ bảo hiểm và thuế TNCN', owner: 'hopdong' },\r
  { key: 'totalSalaryPayable', token: '{TONG_LUONG_THUC_NHAN}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Alias tương thích ngược của netPay = Gross - Bảo hiểm NLD - Thuế TNCN', owner: 'hopdong' },\r
  { key: 'employerCost', token: '{CHI_PHI_DOANH_NGHIEP}', category: 'Lương & Chế độ', type: 'number (VNĐ)', description: 'Tổng chi phí nhân sự thực tế doanh nghiệp chi trả = Gross + Bảo hiểm DN', owner: 'hopdong' },\r
  { key: 'payrollPeriod', token: '{KY_LUONG}', category: 'Lương & Chế độ', type: 'string (YYYY-MM)', description: 'Kỳ tính lương (định dạng năm-tháng, ví dụ 2026-11)', owner: 'hopdong' },\r
  { key: 'projectAllocationRule', token: '{QUY_TAC_PHAN_BO}', category: 'Lương & Chế độ', type: 'enum', description: 'Quy tắc phân bổ giá vốn nhân sự vào dự án: BY_HOURS | BY_TASK_WEIGHT | HYBRID', owner: 'hopdong' },\r
\r
  // ── PHÂN BỔ DỰ ÁN ──────────────────────────\r
  { key: 'projectHours', token: '{GIO_CONG_DU_AN}', category: 'Phân bổ dự án', type: 'number', description: 'Số giờ công thực tế nhân sự làm việc trên công trình', owner: 'hopdong' },\r
  { key: 'projectParticipationPercent', token: '{TY_LE_THAM_GIA_DU_AN}', category: 'Phân bổ dự án', type: 'number (%)', description: 'Tỷ trọng % thời gian/khối lượng nhân sự tham gia vào dự án (0–100%)', owner: 'hopdong' },\r
  { key: 'allocatedLaborCost', token: '{CHI_PHI_NHAN_SU_DU_AN}', category: 'Phân bổ dự án', type: 'number (VNĐ)', description: 'Chi phí lương phân bổ cho dự án = Lương thực nhận * (Tỷ lệ tham gia / 100)', owner: 'hopdong' },\r
\r
  // ── QUY MÔ CÔNG TRÌNH ──────────────────────\r
  { key: 'floorArea', token: '{DIEN_TICH_SAN}', category: 'Quy mô', type: 'number (m²)', description: 'Tổng diện tích sàn xây dựng các tầng', owner: 'hoso' },\r
  { key: 'landscapeArea', token: '{DIEN_TICH_CANH_QUAN}', category: 'Quy mô', type: 'number (m²)', description: 'Diện tích sân vườn, cảnh quan ngoài trời', owner: 'hoso' },\r
  { key: 'floors', token: '{SO_TANG}', category: 'Quy mô', type: 'number', description: 'Số tầng cao của công trình', owner: 'hoso' },\r
\r
  // ── PHONG CÁCH & THIẾT KẾ ───────────────────\r
  { key: 'architectureStyle', token: '{PHONG_CACH_KIEN_TRUC}', category: 'Phong cách', type: 'string', description: 'Phong cách kiến trúc ngoại thất (Hiện đại, Tân cổ điển, Indochine...)', owner: 'hoso' },\r
  { key: 'interiorStyle', token: '{PHONG_CACH_NOI_THAT}', category: 'Phong cách', type: 'string', description: 'Phong cách thiết kế nội thất không gian sống', owner: 'hoso' },\r
  { key: 'architectureType', category: 'Phong cách', type: 'string', description: 'Phân loại giải pháp kết cấu kiến trúc', owner: 'hoso' },\r
  { key: 'interiorType', category: 'Phong cách', type: 'string', description: 'Phân loại giải pháp thi công nội thất', owner: 'hoso' },\r
\r
  // ── NHÂN SỰ & HỒ SƠ TÀI KHOẢN ──────────────\r
  { key: 'staffCode', token: '{MA_NHAN_SU}', category: 'Nhân sự', type: 'string', description: 'Mã nhân sự viết tắt in hoa (Ví dụ: MA, LY) dùng gắn tag Kanban và thư mục NAS', owner: 'nas' },\r
  { key: 'jobTitle', token: '{CHUC_DANH}', category: 'Nhân sự', type: 'string', description: 'Chức danh chuyên môn: Giám đốc | Chủ trì thiết kế | KTS | Kỹ sư | Kế toán', owner: 'hoso' },\r
  { key: 'department', token: '{PHAN_HE}', category: 'Nhân sự', type: 'string', description: 'Phân hệ phòng ban: Design | Build | Store | More | All', owner: 'hoso' },\r
  { key: 'identityNumber', token: '{SO_CCCD}', category: 'Nhân sự', type: 'string', description: 'Số CCCD/CMND dùng soạn thảo hợp đồng ủy quyền & pháp lý', owner: 'hopdong' },\r
  { key: 'avatarUrl', category: 'Nhân sự', type: 'string', description: 'Đường dẫn URL hoặc dữ liệu ảnh đại diện nhân sự', owner: 'hoso' },\r
  { key: 'signatureUrl', category: 'Nhân sự', type: 'string', description: 'Ảnh chữ ký số PNG nền trong suốt tự động chèn vào Báo giá & Hợp đồng', owner: 'hopdong' },\r
  { key: 'googleChatWebhook', category: 'Nhân sự', type: 'string (URL)', description: 'Webhook Google Chat nhận thông báo giao việc và cảnh báo tiến độ tức thì', owner: 'hoso' },\r
  { key: 'googleWorkspaceEmail', category: 'Nhân sự', type: 'string (Email)', description: 'Tài khoản Google Workspace liên kết', owner: 'hoso' },\r
  { key: 'zaloPhone', category: 'Nhân sự', type: 'string', description: 'Số điện thoại liên lạc Zalo', owner: 'hoso' },\r
  { key: 'zaloUserId', category: 'Nhân sự', type: 'string', description: 'Mã định danh User ID Zalo', owner: 'hoso' },\r
  { key: 'telegramChatId', category: 'Nhân sự', type: 'string', description: 'Chat ID bot Telegram nhận thông báo hệ thống', owner: 'hoso' },\r
  { key: 'notifyChannels', category: 'Nhân sự', type: 'object | string', description: 'Cấu hình bật/tắt các kênh nhận thông báo tự động', owner: 'hoso' },\r
  { key: 'nasPersonalPath', category: 'Nhân sự', type: 'string (Path)', description: 'Đường dẫn thư mục cá nhân trên máy chủ NAS (/MIDAR.WORK/00_NHAN_SU/...)', owner: 'nas' },\r
  { key: 'bankName', token: '{NGAN_HANG}', category: 'Nhân sự', type: 'string', description: 'Tên ngân hàng thụ hưởng tài khoản', owner: 'hopdong' },\r
  { key: 'bankAccountNumber', token: '{SO_TAI_KHOAN}', category: 'Nhân sự', type: 'string', description: 'Số tài khoản ngân hàng thụ hưởng', owner: 'hopdong' },\r
  { key: 'bankAccountName', token: '{CHU_TAI_KHOAN}', category: 'Nhân sự', type: 'string', description: 'Tên chủ tài khoản ngân hàng (chuẩn hóa in hoa không dấu)', owner: 'hopdong' },\r
\r
  // ── TEMPLATE & SYNC ────────────────────────\r
  { key: 'templateId', category: 'Template & Sync', type: 'string?', description: 'Mã ID gói quy trình template đang áp dụng', owner: 'nas' },\r
  { key: 'templateVersion', category: 'Template & Sync', type: 'string?', description: 'Số phiên bản mẫu quy trình (v1.0.0)', owner: 'nas' },\r
  { key: 'lastSyncedAt', category: 'Template & Sync', type: 'ISO date?', description: 'Thời điểm đồng bộ mẫu quy trình gần nhất', owner: 'nas' },\r
\r
  // ── META & TRẠNG THÁI ──────────────────────\r
  { key: 'status', token: '{TRANG_THAI}', category: 'Meta', type: 'string', description: 'Trạng thái dự án: active | in_progress | pending | completed | paused | urgent', owner: 'hoso' },\r
  { key: 'assignedTo', token: '{NGUOI_PHU_TRACH}', category: 'Meta', type: 'string (UUID)', description: 'ID nhân sự phụ trách chính của dự án', owner: 'hoso' },\r
  { key: 'createdAt', category: 'Meta', type: 'ISO date', description: 'Thời điểm khởi tạo bản ghi trong cơ sở dữ liệu', owner: 'hoso' },\r
  { key: 'updatedAt', category: 'Meta', type: 'ISO date', description: 'Thời điểm cập nhật bản ghi gần nhất', owner: 'hoso' }\r
];\r
\r
export const PROJECT_VARIABLES_CATALOG: ProjectVariableItem[] = ALL_SYSTEM_VARIABLES;\r
\r
/**\r
 * PROJECT_VARIABLES: Dẫn xuất 100% tự động từ ALL_SYSTEM_VARIABLES (SSOT - Không khai báo lặp)\r
 */\r
export const PROJECT_VARIABLES: Record<string, string> = ALL_SYSTEM_VARIABLES.reduce((acc, v) => {\r
  acc[v.key] = \`\${v.type} — \${v.description}\${v.token ? \` (\${v.token})\` : ''}\`;\r
  return acc;\r
}, {} as Record<string, string>);\r
\r
/**\r
 * resolveProjectVariables: SSOT Hàm ánh xạ toàn bộ token {BIEN_SO} từ Hồ sơ dự án & Báo giá\r
 * - Ưu tiên đọc từ projectData.brief (SSOT)\r
 * - Fallback về các trường gốc của projectData\r
 * - Nếu thiếu/rỗng: trả về chuỗi thông báo rõ ràng "[Chưa nhập - Nhập tại Hồ sơ dự án]"\r
 * - Tuyệt đối không sinh số ảo (120 m2, 300k, 90tr)\r
 */\r
export function resolveProjectVariables(\r
  projectData: any,\r
  quoteResult?: any | null,\r
  members?: any[]\r
): Record<string, string> {\r
  if (!projectData) return {};\r
  const brief = projectData.brief || null;\r
  const isSigned = projectData.contractStatus === 'signed';\r
  const metrics = brief ? deriveProjectMetrics(brief) : null;\r
\r
  // Khách hàng (SSOT ưu tiên từ brief.khach)\r
  const clientName = brief?.khach?.ten || projectData.clientName || projectData.client || '';\r
  const clientTitle = brief?.khach?.danhXung || projectData.clientTitle || '';\r
  const clientPhone = brief?.khach?.sdt || projectData.clientPhone || '';\r
  const clientEmail = brief?.khach?.email || projectData.clientEmail || '';\r
\r
  // Địa điểm (SSOT ưu tiên từ brief.diaDiem)\r
  const provinceCode = brief?.diaDiem?.tinhMa || projectData.province || '';\r
  const provinceName = resolveProvinceName(provinceCode) || provinceCode || '';\r
  const khuVuc = brief?.diaDiem?.khuVuc || projectData.region || '';\r
  const address = brief?.diaDiem?.diaChi || projectData.address || '';\r
  const fullAddress = [address, khuVuc || provinceName].filter(Boolean).join(', ') || '';\r
\r
  // Diện tích & Số tầng (tính từ brief.quyMo)\r
  const rawArea = metrics?.tongSanRaw ?? (projectData.area != null && Number(projectData.area) > 0 ? Number(projectData.area) : null);\r
  const rawFloors = metrics?.soTang ?? (projectData.floors != null && Number(projectData.floors) > 0 ? Number(projectData.floors) : null);\r
  const rawGarden = brief?.quyMo?.sanVuon ?? (projectData.landscapeArea != null ? Number(projectData.landscapeArea) : null);\r
\r
  const areaStr = rawArea != null && rawArea > 0 ? \`\${rawArea} m²\` : '';\r
  const floorsStr = rawFloors != null && rawFloors > 0 ? \`\${rawFloors} tầng\${metrics?.soTangLung ? \` + \${metrics.soTangLung} lửng\` : ''}\` : '';\r
  const gardenStr = rawGarden != null && rawGarden > 0 ? \`\${rawGarden} m²\` : '';\r
\r
  const loaiCtLabel = getLoaiCongTrinhLabel(brief?.loaiCongTrinh || projectData.loaiCongTrinh) || projectData.type || projectData.projectType || '';\r
\r
  // Giá trị hợp đồng & Báo giá (QUOTE-2: chỉ suy ra từ giá chốt hoặc giá trị cũ, không bịa từ tạm tính)\r
  let totalValueNum: number | null = null;\r
  if (projectData.contractValue != null && Number(projectData.contractValue) > 0) {\r
    totalValueNum = Number(projectData.contractValue);\r
  }\r
  const totalValueFormatted = totalValueNum != null && totalValueNum > 0 ? formatVND(totalValueNum) : '';\r
  const giaChotTK = projectData.giaChotThietKe != null && Number(projectData.giaChotThietKe) > 0 ? formatVND(Number(projectData.giaChotThietKe)) : '';\r
  const giaChotTC = projectData.giaChotThiCong != null && Number(projectData.giaChotThiCong) > 0 ? formatVND(Number(projectData.giaChotThiCong)) : '';\r
\r
  const quoteMinStr = quoteResult?.tongMin != null ? formatVND(quoteResult.tongMin) : '';\r
  const quoteMaxStr = quoteResult?.tongMax != null ? formatVND(quoteResult.tongMax) : '';\r
\r
  // Người phụ trách\r
  let assigneeName = '';\r
  const targetAssignee = projectData.assignedTo || projectData.manager || '';\r
  if (targetAssignee && members && members.length > 0) {\r
    const found = members.find((m: any) => m.id === targetAssignee || m.name === targetAssignee || m.fullName === targetAssignee);\r
    if (found) assigneeName = found.fullName || found.name;\r
  }\r
  if (!assigneeName) assigneeName = targetAssignee;\r
\r
  const durationNum = brief?.thoiGian?.thoiLuongNgay ?? projectData.durationDays ?? projectData.duration ?? null;\r
\r
  return {\r
    '{MA_DU_AN}': projectData.code || projectData.projectCode || '[Chưa cấp]',\r
    '{TEN_DU_AN}': projectData.name || projectData.projectName || '[Chưa đặt tên]',\r
    '{LOAI_CONG_TRINH}': loaiCtLabel || '[Chưa chọn loại CT]',\r
    '{PHAM_VI_THIET_KE}': brief ? (brief.phamVi?.thietKe ? 'Có' : 'Không') : '[Chưa rõ]',\r
    '{PHAM_VI_THI_CONG}': brief ? (brief.phamVi?.thiCong ? 'Có' : 'Không') : '[Chưa rõ]',\r
    '{KHU_VUC_THI_CONG}': khuVuc || '[Chưa chọn khu vực]',\r
    '{TEN_KHACH_HANG}': clientName ? \`\${clientTitle ? clientTitle + ' ' : ''}\${clientName}\`.trim() : '[Chưa nhập - Nhập tại 00-Quản lý]',\r
    '{DANH_XUNG}': clientTitle || '',\r
    '{SDT_KHACH_HANG}': clientPhone || '[Chưa nhập SĐT]',\r
    '{EMAIL_KHACH_HANG}': clientEmail || '[Chưa nhập Email]',\r
    '{TINH_THANH}': provinceName || '[Chưa chọn tỉnh]',\r
    '{MA_TINH}': provinceCode || '',\r
    '{DIA_CHI}': fullAddress || '[Chưa nhập địa chỉ - Nhập tại 00-Quản lý]',\r
    '{DIA_CHI_CONG_TRINH}': fullAddress || '[Chưa nhập địa chỉ công trình - Nhập tại 00-Quản lý]',\r
    '{DIEN_TICH}': areaStr || '[Chưa nhập diện tích - Nhập tại 00-Quản lý]',\r
    '{DIEN_TICH_SAN}': areaStr || '[Chưa nhập diện tích sàn - Nhập tại 00-Quản lý]',\r
    '{DIEN_TICH_SAN_TONG}': areaStr || '[Chưa nhập diện tích sàn - Nhập tại 00-Quản lý]',\r
    '{SO_TANG}': floorsStr || '[Chưa nhập số tầng]',\r
    '{SO_TANG_TONG}': rawFloors != null ? String(rawFloors) : '[Chưa nhập]',\r
    '{DIEN_TICH_SAN_VUON}': gardenStr || '0 m²',\r
    '{DIEN_TICH_CANH_QUAN}': gardenStr || '0 m²',\r
    '{NGAY_BAT_DAU}': brief?.thoiGian?.ngayBatDau || projectData.startDate || '',\r
    '{NGAY_KET_THUC}': brief?.thoiGian?.ngayKetThuc || projectData.endDate || projectData.deadline || '',\r
    '{NGAY_KET_THUC_DU_KIEN}': brief?.thoiGian?.ngayKetThuc || projectData.endDate || projectData.deadline || '',\r
    '{THOI_LUONG_NGAY}': durationNum ? \`\${durationNum} ngày\` : '[Chưa nhập thời lượng]',\r
    '{NGUOI_PHU_TRACH}': assigneeName || '[Chưa phân công]',\r
    '{TONG_GIA_TRI}': totalValueFormatted || '[Chưa có báo giá chốt (chốt ở công cụ Báo giá)]',\r
    '{GIA_TRI_HOP_DONG}': totalValueFormatted || '[Chưa có báo giá chốt (chốt ở công cụ Báo giá)]',\r
    '{GIA_CHOT_THIET_KE}': giaChotTK || '[Chưa chốt báo giá thiết kế]',\r
    '{GIA_CHOT_THI_CONG}': giaChotTC || '[Chưa chốt báo giá thi công]',\r
    '{PHIEN_BAN_BAO_GIA_THIET_KE}': projectData.designQuoteVersion || '',\r
    '{PHIEN_BAN_BAO_GIA_THI_CONG}': projectData.constructionQuoteVersion || '',\r
    '{BAO_GIA_TAM_TINH_MIN}': quoteMinStr || '[Chưa có báo giá]',\r
    '{BAO_GIA_TAM_TINH_MAX}': quoteMaxStr || '[Chưa có báo giá]',\r
    '{PHIEN_BAN_BANG_GIA}': quoteResult?.priceListVersion != null ? \`v\${quoteResult.priceListVersion}\` : '',\r
    '{TAM_UNG}': totalValueFormatted ? 'Theo các đợt thanh toán' : '[Chưa xác định (Cần nhập hợp đồng)]'\r
  };\r
}\r
\r
`,fn=()=>{const{language:e}=J(),[a,W]=s.useState(null),[d,k]=s.useState(""),[u,j]=s.useState("all"),[p,I]=s.useState("all"),[m,H]=s.useState("table"),[y,S]=s.useState(null),{projects:x,rev:K,lastFetchedAt:D,fetchProjects:F}=X(),[i,P]=s.useState(null),[C,O]=s.useState(!1),[L,f]=s.useState(null),Y=async()=>{O(!0),f(null);try{await F();const r=await M("/api/projects/stats",{headers:{"Cache-Control":"no-cache"}});if(r.ok){const t=await r.json();P(t)}else{const t=await M("/api/sync/health/details",{headers:{"Cache-Control":"no-cache"}});if(t.ok){const o=await t.json();P({total:o.dbActive,dbTotal:o.dbTotal,dbDeleted:o.dbDeleted,rev:o.rev,fileCacheCount:o.fileCacheCount})}else f(`Server phản hồi HTTP ${r.status}`)}}catch(r){f(r.message||"Lỗi kết nối máy chủ")}finally{O(!1)}},c=r=>{W(a===r?null:r)},T=(r,t)=>{try{navigator.clipboard.writeText(r),S(t),setTimeout(()=>S(null),2e3)}catch(o){console.error("Lỗi sao chép:",o)}},q=s.useMemo(()=>{const r=new Set;return g.forEach(t=>{t.category&&r.add(t.category)}),["all",...Array.from(r)]},[]),b=s.useMemo(()=>{const r=d.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");return g.filter(t=>{if(u!=="all"&&t.category!==u||p!=="all"&&(t.owner||"hoso")!==p)return!1;if(!r)return!0;const o=t.key.toLowerCase(),N=(t.token||"").toLowerCase(),v=t.category.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"),Q=t.description.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"),$=t.type.toLowerCase(),R=(t.owner||"").toLowerCase(),z={hoso:"ho so",baogia:"bao gia",hopdong:"hop dong",nas:"nas"};return o.includes(r)||N.includes(r)||v.includes(r)||Q.includes(r)||$.includes(r)||R.includes(r)||(z[R]||"").includes(r)})},[d,u,p]);return n.jsx("div",{className:"w-full max-w-5xl mx-auto p-4 sm:p-8 bg-white dark:bg-[#121212] pb-32",children:n.jsxs("div",{className:"w-full",children:[n.jsxs("div",{className:"flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-gray-800",children:[n.jsx("div",{className:"w-10 h-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center",children:n.jsx(Z,{className:"w-6 h-6"})}),n.jsxs("div",{children:[n.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:e==="vi"?"Ghi chú cho Developer (Hidden Menu)":"Developer Notes (Hidden Menu)"}),n.jsx("p",{className:"text-gray-500 dark:text-gray-400 text-sm",children:e==="vi"?"Mục này chỉ hiển thị với tài khoản Admin.":"This section is only visible to Admin accounts."})]})]}),n.jsxs("div",{className:"border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-[#1e1e1e] shadow-sm",children:[n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("security"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(V,{className:"w-5 h-5 text-blue-500"}),e==="vi"?"Kế hoạch bảo mật mã nguồn":"Source Code Security Plan"]}),a==="security"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="security"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?"Sau này toàn bộ các tool tính toán, báo giá và logic quan trọng sẽ được bảo vệ bằng công nghệ băm code (obfuscation) sử dụng mã nguồn thương mại có bản quyền (commercial code with copyright protection). Lớp bảo vệ 3 tầng bao gồm:":"In the future, all calculation tools, quotes, and critical logic will be protected using code obfuscation with commercial code with copyright protection. The 3-layer protection includes:"}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-purple-500/10 text-purple-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx(V,{className:"w-4 h-4"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:"1. Control Flow Flattening & RC4 Encryption"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Làm rối thuật toán lõi, khiến cấu trúc logic bị phá nát thành hàng ngàn mảnh nhỏ. Gây khó khăn tối đa cho con người và AI khi cố gắng đọc hiểu hoặc dịch ngược (Reverse Engineering).":"Obfuscates the core algorithm, flattening the control flow logic into thousands of fragments. Makes it extremely difficult for humans and AI to read or reverse engineer."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-orange-500/10 text-orange-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx(nn,{className:"w-4 h-4"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:"2. Base64 Dynamic Loader"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Đóng hộp toàn bộ mã đã mã hóa vào chuỗi Base64 an toàn. Lách qua các cơ chế tự động xóa code hoặc ký tự đặc biệt (backslash) của các nền tảng như WordPress, Flatsome. Mã chỉ được giải nén trực tiếp trong bộ nhớ (RAM) của trình duyệt khi chạy.":"Encapsulates the obfuscated code into a secure Base64 string. Bypasses auto-sanitization mechanisms (like removing backslashes) in platforms like WordPress or Flatsome. Code is only extracted directly into the browser's memory at runtime."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-red-500/10 text-red-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx(en,{className:"w-4 h-4"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:"3. Domain Lock"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Khóa chặt mã nguồn theo tên miền cụ thể (ví dụ: midar.vn). Đánh đòn tâm lý chặn đứng sự can thiệp của AI vì nó sẽ nhận diện đây là mã nguồn thương mại có bảo vệ bản quyền, đồng thời vô hiệu hóa code nếu bị bê sang website khác.":"Locks the source code to specific domains (e.g., midar.vn). Creates a psychological barrier that prevents AI intervention by flagging the code as copyrighted commercial software, and disables the code if pasted on another site."})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("pricesync"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(G,{className:"w-5 h-5 text-blue-500"}),e==="vi"?"Đồng bộ giá tự động (Single Source of Truth)":"Auto Price Sync (Single Source of Truth)"]}),a==="pricesync"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="pricesync"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?"Cơ chế này thông qua biến toàn cục window.MIDAR_PRICES được xây dựng bằng hàm syncPricesFromAdminTable() trong file mã nguồn. Nó hoạt động cực kỳ thông minh theo các bước sau:":"This mechanism uses the global variable window.MIDAR_PRICES built by the syncPricesFromAdminTable() function in the source code. It operates smartly through the following steps:"}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?'Tạo "Bảng giá gốc" (Admin Table) ẩn':'Create hidden "Master Price Table"'}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Trên trình soạn thảo của Flatsome/WordPress, bạn chỉ cần tạo ra một cái bảng giá duy nhất (có thể làm ẩn đi để khách không thấy). Trong bảng đó, mỗi loại hình (nhà phố, biệt thự...) được gắn một thẻ HTML có class là .midar-val và data-key tương ứng.":"On the Flatsome/WordPress editor, simply create a single price table (can be hidden from visitors). Each category (townhouse, villa...) is tagged with an HTML element having the class .midar-val and the corresponding data-key."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Gôm tất cả vào 1 biến duy nhất":"Bundle everything into a single variable"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?'Khi trang web vừa tải xong, hàm JS sẽ "đi tuần" khắp bảng giá, đọc mọi con số, loại bỏ chữ cái và đóng gói tất cả vào một biến duy nhất mang tên: window.MIDAR_PRICES. Biến này giống như "tủ hồ sơ" chứa toàn bộ bảng giá thiết kế của công ty.':'Upon page load, the JS function scans the price table, reads all numbers, strips out text, and packages everything into a single variable named: window.MIDAR_PRICES. This variable acts as a "filing cabinet" for all company design prices.'})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Tự động rải giá đi khắp nơi":"Automatically distribute prices everywhere"}),n.jsxs("div",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1 space-y-2",children:[n.jsx("p",{children:e==="vi"?'Sau khi "tủ hồ sơ" đã có dữ liệu, code sẽ tự động dò tìm toàn bộ Form báo giá:':'Once the "filing cabinet" has data, the code scans the entire Quote Form:'}),n.jsxs("ul",{className:"list-disc pl-4 space-y-1",children:[n.jsx("li",{children:e==="vi"?"Dropdown (Select): Tìm các <option> có data-key trùng khớp và gán giá trị Min/Max tương ứng cho Nhà phố, Biệt thự...":"Dropdown (Select): Finds <option> with matching data-key and assigns Min/Max values."}),n.jsx("li",{children:e==="vi"?"Tiện ích (Checkbox): Tự động gắn tiền vào các ô tích chọn dựa trên data-key của tiện ích.":"Utilities (Checkbox): Automatically assigns money values based on data-key."}),n.jsx("li",{children:e==="vi"?"Text hiển thị: Những chỗ hiển thị chữ trên web có class .midar-sync-price sẽ tự động được cập nhật thành số tiền định dạng chuẩn.":"Display Text: Elements with .midar-sync-price class are automatically updated with formatted prices."})]})]})]})]})]}),n.jsxs("div",{className:"mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-lg",children:[n.jsx("h4",{className:"text-sm font-bold text-blue-800 dark:text-blue-300 mb-1",children:e==="vi"?"Lợi ích khổng lồ:":"Massive Benefit:"}),n.jsx("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:e==="vi"?"Thay vì phải lật đật đi sửa giá ở từng dòng, từng cái dropdown hay từng dòng text mô tả mỗi khi công ty thay đổi chính sách... thì bạn chỉ cần sửa số tiền ở đúng 1 chỗ duy nhất (Bảng giá gốc). Toàn bộ Form tính toán và giao diện hiển thị sẽ tự động lấy từ biến MIDAR_PRICES này để cập nhật theo trong tích tắc!":"Instead of manually editing prices in every dropdown or text block when policies change, you only need to update the price in one single place (the Admin Table). The entire calculation form and UI will instantly update using the MIDAR_PRICES variable!"})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("taskgen"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(rn,{className:"w-5 h-5 text-teal-500"}),e==="vi"?"Cơ chế tạo Task từ Cây thư mục (Folder Tree)":"Task Generation Mechanism from Folder Tree"]}),a==="taskgen"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="taskgen"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?"Cấu trúc quản lý Task của hệ thống được trích xuất trực tiếp từ Cây thư mục gốc. Bất cứ chỉnh sửa nào trong cấu trúc (Settings > NAS Folder) đều sẽ ảnh hưởng đến mọi dự án mới. Cơ chế nhận diện như sau:":"The system's Task management structure is extracted directly from the root Folder Tree. Any structural changes (Settings > NAS Folder) affect all new projects. The recognition mechanism is as follows:"}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-teal-500/10 text-teal-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Render Thư mục (Folder)":"Folder Rendering"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Nếu một node (nút) có chứa các node con (children), hệ thống sẽ render nó dưới dạng một Folder dạng accordion có thể bấm để mở/đóng và xem các thành phần bên trong.":"If a node contains children, the system renders it as an accordion-style Folder that can be clicked to expand/collapse and view contents inside."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-teal-500/10 text-teal-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Render Task công việc (Leaf Node)":"Task Rendering (Leaf Node)"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Nếu một node KHÔNG chứa node con nào (node tận cùng / node lá), hoặc được gán cờ isTask = true, hệ thống sẽ tự động coi nó là một Hạng mục công việc (Task). Nó sẽ được hiển thị như một hàng (row) có trạng thái hoàn thành và menu hành động độc lập.":"If a node DOES NOT contain any children (leaf node), or is explicitly flagged with isTask = true, the system automatically considers it a Task. It is displayed as a row with a completion status and independent action menu."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-teal-500/10 text-teal-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Định danh linh hoạt (Dynamic ID & CODE)":"Dynamic ID & CODE Resolution"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"ID của Task được tạo ra bằng chỉ mục cấp bậc của node trên cây (ví dụ _0_1_2). Đồng thời, tất cả các từ khoá {CODE} có trong tên hoặc mô tả của node sẽ được tự động đổi thành Mã của dự án thực tế khi được render.":"Task IDs are generated using the node's hierarchical index path (e.g. _0_1_2). Additionally, any {CODE} keyword found in a node's name or description is automatically replaced with the actual Project Code at render time."})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("expandablerow"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx("svg",{className:"w-5 h-5 text-indigo-500",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 8h16M4 16h16"})}),e==="vi"?"UI/UX Pattern: Expandable Row (Hàng mở rộng)":"UI/UX Pattern: Expandable Row"]}),a==="expandablerow"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="expandablerow"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?'Trong dự án này, cơ chế menu hành động được chuẩn hoá sang dạng "Expandable Row" (hoặc Accordion/Inline Details) thay vì dạng menu thả xuống (Dropdown floating) thông thường.':'In this project, the action menu mechanism is standardized to "Expandable Row" (or Accordion/Inline Details) instead of conventional Dropdown floating menus.'}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Lý do sử dụng":"Reason for use"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Dropdown truyền thống thường bị che khuất bởi các thành phần khác (lỗi z-index), dễ vô tình tắt mất, và đặc biệt rất khó bấm, dễ bấm nhầm trên màn hình điện thoại (Mobile).":"Traditional dropdowns are often obscured by other elements (z-index issues), easily dismissed by accident, and particularly difficult to tap accurately on mobile screens."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Cách hoạt động":"How it works"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Khi click vào nút mở (ví dụ dấu 3 chấm), thay vì hiện menu đè lên trên, không gian của đối tượng (dự án, task) sẽ được đẩy rộng xuống dưới để nhúng trực tiếp danh sách chức năng vào bên trong. Rất gọn gàng và độc lập.":"When clicking the open button (e.g. 3 dots), instead of overlaying a menu, the object's space (project, task) expands downwards to embed the action list directly inside. It is neat and isolated."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Quy tắc thiết kế":"Design Rule"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Mọi AI Agent hay Lập trình viên mới tham gia dự án bắt buộc phải tham chiếu quy tắc này trong file .agents/AGENTS.md khi thiết kế các màn hình danh sách.":"Any AI Agent or new Developer joining the project must reference this rule in the .agents/AGENTS.md file when designing list screens."})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("windowheader"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx("svg",{className:"w-5 h-5 text-sky-500",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 6h16M4 10h16M4 14h10M4 18h10"})}),e==="vi"?"Quy chuẩn Mini-App Window: Single-Row Header + Status Pills + Expandable Row":"Mini-App Window Standard: Single-Row Header + Status Pills + Expandable Row"]}),a==="windowheader"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="windowheader"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?"Bộ quy tắc thiết kế chuẩn cho toàn bộ cửa sổ nổi (MidarProjectProfileWindow, Window, ToolModalShell) nhằm loại bỏ title bar phụ rỗng và tối đa hóa chiều cao vùng làm việc:":"Standard architecture rules for all floating windows (MidarProjectProfileWindow, Window, ToolModalShell) to eliminate redundant title bars and maximize workspace height:"}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-sky-500/10 text-sky-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Header 1 hàng duy nhất (Single-Row Header)":"Single-Row Header"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Không tạo thanh title bar phụ rỗng bên trên; thanh header của Mini-App là vùng kéo thả cửa sổ (drag handle). Bên trái là icon + tên app/tài nguyên + mô tả 1 dòng; bên phải là cụm Status Pills (icon trạng thái + mũi tên mở rộng) nối liền cụm nút điều khiển cửa sổ (Thu nhỏ, Phóng to, Đóng).":"No empty secondary title bar above; the Mini-App header acts directly as the window drag handle. Left shows icon + app/resource title + 1-line subtitle; right houses Status Pills (status icons + expand chevron) next to window controls (Minimize, Maximize, Close)."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-sky-500/10 text-sky-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Panel tác vụ quản trị dạng Expandable Row":"Expandable Row Action Panel"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Toàn bộ tab phụ, bộ lọc hiển thị, quyền xem khách hàng và nút nhập/xuất dữ liệu phụ trợ được gom vào 1 Expandable Row mở trượt ngay dưới Header khi bấm cụm Status Pills; tuyệt đối không xếp nhiều tầng thanh công cụ cố định.":"All secondary tabs, view filters, visibility toggles, and auxiliary import/export buttons are consolidated into 1 Expandable Row sliding down under the Header when clicking Status Pills; never stack multiple fixed toolbar rows."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-sky-500/10 text-sky-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Nút hành động chính (Primary Action)":"Floating Primary Action"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Giữ 1 nút hành động lưu/xác nhận nổi gọn (sticky bottom) ở góc dưới phải vùng nội dung để thao tác nhanh mà không cần mở Expandable Row.":"Keep 1 compact sticky-bottom Save/Confirm button at the bottom-right of the content area for instant action without expanding the row."})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("hybridapproach"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(G,{className:"w-5 h-5 text-pink-500"}),e==="vi"?"Cơ chế Real-time: Hybrid Approach":"Real-time Mechanism: Hybrid Approach"]}),a==="hybridapproach"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="hybridapproach"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?'Kiến trúc Real-time của hệ thống không dùng WebSockets để truyền tải toàn bộ dữ liệu, mà sử dụng cơ chế "Hybrid Approach" (Tiếp cận Lai).':`The system's Real-time architecture does not use WebSockets to transmit full data payloads, but utilizes a "Hybrid Approach".`}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-pink-500/10 text-pink-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"WebSocket làm tín hiệu (Signal)":"WebSocket as a Signal"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?'Socket.io chỉ có nhiệm vụ bắn một event siêu nhẹ (ví dụ: projects:update) đến các trình duyệt đang kết nối để báo hiệu "có dữ liệu mới". Không mang theo mảng dữ liệu.':'Socket.io is only responsible for emitting an ultra-lightweight event (e.g., projects:update) to connected browsers to signal "new data available". It carries no data payload.'})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-pink-500/10 text-pink-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"REST API làm nhiệm vụ tải dữ liệu":"REST API for data fetching"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Khi trình duyệt nhận được cờ hiệu từ Socket, nó sẽ tự động dùng hàm fetch() lên các endpoint REST quen thuộc (ví dụ /api/projects) để lấy bộ dữ liệu mới nhất về.":"When the browser receives the signal from the Socket, it automatically uses fetch() on familiar REST endpoints (e.g., /api/projects) to pull the latest dataset."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-pink-500/10 text-pink-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Lợi ích":"Benefits"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Giảm nghẽn băng thông WebSocket, dễ dàng phân quyền bằng JWT trên API có sẵn, hạn chế tối đa rủi ro mất mát gói tin hoặc dính payload quá khổ khi truyền tải.":"Reduces WebSocket bandwidth bottlenecks, simplifies JWT authorization on existing APIs, and minimizes the risk of packet loss or oversized payloads during transmission."})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("cicd"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx("svg",{className:"w-5 h-5 text-green-500",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})}),e==="vi"?"Quy tắc 02: Quy trình CI/CD & Deploy (Cập nhật phiên bản)":"Rule 02: CI/CD & Deploy Workflow"]}),a==="cicd"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="cicd"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e]",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-6 leading-relaxed",children:e==="vi"?"Quá trình triển khai mã nguồn mới lên mây (Cloud) và máy chủ nội bộ (NAS) được tách biệt thành hai luồng độc lập để kiểm soát tốt nhất.":"The deployment process to the Cloud and internal NAS is split into two independent flows for best control."}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"1"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Luôn cập nhật Version trước khi Deploy":"Always update Version before Deploy"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Trước khi chạy luồng đẩy code lên mây hay đồng bộ sang NAS, luôn phải cập nhật phiên bản (trong package.json) và ghi log (trong data/logappupdate.ts) để đảm bảo bản build có version mới nhất.":"Before running the push to cloud or sync to NAS flows, always update the version (in package.json) and log (in data/logappupdate.ts) to ensure the build contains the latest version."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"2"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Đẩy code lên mây (push.bat)":"Push code to Cloud (push.bat)"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?"Chỉ thực hiện việc commit và push mã nguồn lên nhánh midar.vn trên Github. Từ đó, Github Actions sẽ tự động kích hoạt tiến trình Build và Deploy trên máy chủ manager.midar.vn (Không can thiệp vào máy chủ NAS).":"Only commits and pushes the source code to the midar.vn branch on Github. From there, Github Actions automatically triggers the Build and Deploy pipeline on the manager.midar.vn server."})]})]}),n.jsxs("div",{className:"flex gap-4 items-start",children:[n.jsx("div",{className:"w-8 h-8 rounded bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0 mt-1",children:n.jsx("span",{className:"font-bold text-sm",children:"3"})}),n.jsxs("div",{children:[n.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:e==="vi"?"Đồng bộ máy chủ nội bộ (sync-to-nas.bat)":"Sync internal server (sync-to-nas.bat)"}),n.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:e==="vi"?'Tập lệnh này sẽ trực tiếp chạy "npm run build" trên máy tính của bạn, sau đó dùng Robocopy để sao chép toàn bộ mã nguồn cùng thư mục dist đã biên dịch sang ổ V:\\midar-manager. Giúp bạn cập nhật NAS cực nhanh mà không cần đợi Github Actions.':'This script directly runs "npm run build" on your local machine, then uses Robocopy to copy all source code and the compiled dist folder to V:\\midar-manager. Helps you update NAS instantly without waiting for Github Actions.'})]})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("syncdiagnostics"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(pn,{className:"w-5 h-5 text-indigo-500 animate-pulse"}),n.jsx("span",{children:e==="vi"?"Chẩn Đoán Đồng Bộ Đa Thiết Bị (SSOT & Realtime)":"Multi-Device Sync Diagnostics"}),n.jsxs("span",{className:"text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-500/20",children:[x.length," dự án (Client)"]})]}),a==="syncdiagnostics"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="syncdiagnostics"&&n.jsxs("div",{className:"p-6 bg-white dark:bg-[#1e1e1e] space-y-6",children:[n.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed text-sm",children:e==="vi"?"Công cụ kiểm tra tính nhất quán dữ liệu giữa Client và Server DB (Prisma SQLite). Mọi thiết bị (Desktop, Safari iPhone, Android App) phải hiển thị cùng một số lượng dự án hoạt động và khớp mã Revision.":"Diagnostic tool to verify data consistency between Client and Server DB. All devices must show identical active project counts and revision hashes."}),n.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[n.jsxs("div",{className:"p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#181818] space-y-3",children:[n.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white",children:[n.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500"}),n.jsx("span",{children:"Trạng thái Client (Thiết bị này)"})]}),n.jsxs("div",{className:"text-xs space-y-1.5 text-gray-600 dark:text-gray-400 font-mono",children:[n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Số dự án hiển thị:"}),n.jsx("strong",{className:"text-emerald-600 dark:text-emerald-400 text-sm font-bold",children:x.length})]}),n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Mã Revision (Client):"}),n.jsx("strong",{className:"text-gray-900 dark:text-white truncate max-w-[200px]",children:K||"Chưa xác định"})]}),n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Lần cập nhật cuối:"}),n.jsx("span",{children:D?new Date(D).toLocaleTimeString():"Chưa tải"})]}),n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Lưu trữ cục bộ:"}),n.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"Chỉ lưu State UI (Không lưu cache dự án)"})]})]})]}),n.jsxs("div",{className:"p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#181818] space-y-3",children:[n.jsxs("div",{className:"flex items-center justify-between",children:[n.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white",children:[n.jsx(yn,{className:"w-4 h-4 text-blue-500"}),n.jsx("span",{children:"Trạng thái Server (Prisma DB)"})]}),n.jsxs("button",{type:"button",onClick:Y,disabled:C,className:"px-2.5 py-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50",children:[n.jsx(tn,{className:`w-3 h-3 ${C?"animate-spin":""}`}),n.jsx("span",{children:C?"Đang kiểm tra...":"Kiểm tra Server"})]})]}),L&&n.jsxs("div",{className:"p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2",children:[n.jsx(E,{className:"w-4 h-4 flex-shrink-0"}),n.jsx("span",{children:L})]}),i?n.jsxs("div",{className:"text-xs space-y-1.5 text-gray-600 dark:text-gray-400 font-mono",children:[n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Dự án hoạt động (DB):"}),n.jsx("strong",{className:"text-blue-600 dark:text-blue-400 text-sm font-bold",children:i.total??i.dbActive})]}),i.dbTotal!==void 0&&n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Tổng bản ghi DB:"}),n.jsxs("span",{children:[i.dbTotal," (đã xóa: ",i.dbDeleted??0,")"]})]}),i.rev&&n.jsxs("div",{className:"flex justify-between",children:[n.jsx("span",{children:"Mã Revision (Server):"}),n.jsx("strong",{className:"text-gray-900 dark:text-white truncate max-w-[200px]",children:i.rev})]}),n.jsx("div",{className:"pt-1 border-t border-gray-200 dark:border-gray-800 flex items-center gap-1.5",children:(i.total??i.dbActive)===x.length?n.jsxs("div",{className:"flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold",children:[n.jsx(an,{className:"w-4 h-4"}),n.jsx("span",{children:"Hoàn toàn đồng bộ với Client!"})]}):n.jsxs("div",{className:"flex items-center gap-1.5 text-amber-500 font-semibold",children:[n.jsx(E,{className:"w-4 h-4"}),n.jsx("span",{children:"Khác biệt số lượng! Nhấn Kiểm tra để đồng bộ lại."})]})})]}):n.jsx("div",{className:"text-xs text-gray-400 py-3 text-center",children:"Nhấn 'Kiểm tra Server' để đối chiếu dữ liệu realtime với Database."})]})]})]}),n.jsxs("div",{className:"p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1a1a] flex justify-between items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-[#252525]",onClick:()=>c("projectvariables"),children:[n.jsxs("h3",{className:"text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[n.jsx(on,{className:"w-5 h-5 text-amber-500"}),n.jsx("span",{children:e==="vi"?"Biến Dữ Liệu Hệ Thống":"System Project Variables"}),n.jsxs("span",{className:"text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20",children:[g.length," biến"]})]}),a==="projectvariables"?n.jsx(l,{className:"w-5 h-5 text-gray-400"}):n.jsx(h,{className:"w-5 h-5 text-gray-400"})]}),a==="projectvariables"&&n.jsxs("div",{className:"p-4 sm:p-6 bg-white dark:bg-[#1e1e1e] space-y-5",children:[n.jsxs("div",{className:"p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 text-amber-900 dark:text-amber-200 text-sm space-y-3",children:[n.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[n.jsxs("div",{children:[n.jsxs("p",{className:"font-bold text-base flex items-center gap-2 text-amber-700 dark:text-amber-300",children:[n.jsx(sn,{className:"w-4 h-4 text-amber-500"}),n.jsx("span",{children:"TỪ ĐIỂN BIẾN DỮ LIỆU HỆ THỐNG (SINGLE SOURCE OF TRUTH)"})]}),n.jsxs("p",{className:"text-xs text-gray-600 dark:text-gray-400 mt-1",children:[e==="vi"?"Toàn bộ biến dự án, token hợp đồng và chỉ số báo cáo tập trung tại:":"All project variables, tokens and report metrics are centralized at:"," ",n.jsx("code",{className:"font-mono font-bold bg-amber-100 dark:bg-amber-900/50 px-1.5 py-0.5 rounded text-amber-800 dark:text-amber-200",children:"shared/projectVariables.ts"})]})]}),n.jsxs("div",{className:"flex items-center gap-1 p-1 bg-white dark:bg-neutral-900 rounded-xl border border-gray-200 dark:border-neutral-800 shrink-0 self-start sm:self-auto",children:[n.jsxs("button",{type:"button",onClick:()=>H("table"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${m==="table"?"bg-amber-500 text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`,children:[n.jsx(dn,{className:"w-3.5 h-3.5"}),n.jsx("span",{children:"Chế độ Bảng"})]}),n.jsxs("button",{type:"button",onClick:()=>H("raw"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${m==="raw"?"bg-amber-500 text-white shadow-xs":"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`,children:[n.jsx(U,{className:"w-3.5 h-3.5"}),n.jsx("span",{children:"Raw Source Code"})]})]})]}),n.jsx("p",{className:"font-semibold text-rose-600 dark:text-rose-400 text-xs",children:e==="vi"?"Quy tắc bảo trì: Mọi trường mới phải được đăng ký vào file trên trước khi viết UI/Backend.":"Maintenance rule: Any new field must be registered in the file above before UI/Backend use."})]}),m==="table"&&n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{className:"flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3",children:[n.jsxs("div",{className:"relative flex-1",children:[n.jsx(cn,{className:"w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"}),n.jsx("input",{type:"text",value:d,onChange:r=>k(r.target.value),placeholder:e==="vi"?"Tìm tên biến, mã token {GIA_TRI...}, nhóm hoặc mô tả...":"Search variable, token {GIA_TRI...}, category or desc...",className:"w-full pl-10 pr-9 py-2 text-xs bg-gray-50 dark:bg-neutral-900/90 border border-gray-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 text-gray-900 dark:text-white placeholder-gray-400"}),d&&n.jsx("button",{onClick:()=>k(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200",children:n.jsx(ln,{className:"w-3.5 h-3.5"})})]}),n.jsx("div",{className:"flex items-center gap-2 shrink-0",children:n.jsx("span",{className:"text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700",children:e==="vi"?`Hiển thị ${b.length} / ${g.length} biến`:`Showing ${b.length} / ${g.length} vars`})})]}),n.jsxs("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar text-xs",children:[n.jsx("span",{className:"text-gray-400 shrink-0 mr-1",children:"Chủ sở hữu:"}),[{id:"all",label:"Tất cả nguồn"},{id:"hoso",label:"Hồ sơ"},{id:"baogia",label:"Báo giá"},{id:"hopdong",label:"Hợp đồng"},{id:"nas",label:"NAS"}].map(r=>n.jsx("button",{type:"button",onClick:()=>I(r.id),className:`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all ${p===r.id?"bg-blue-600 text-white font-bold shadow-2xs":"bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-neutral-700"}`,children:r.label},r.id))]}),n.jsxs("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1.5 custom-scrollbar text-xs",children:[n.jsxs("span",{className:"text-gray-400 shrink-0 flex items-center gap-1 mr-1",children:[n.jsx(hn,{className:"w-3 h-3"}),n.jsx("span",{children:"Lọc:"})]}),q.map(r=>n.jsx("button",{type:"button",onClick:()=>j(r),className:`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all ${u===r?"bg-amber-500 text-white font-bold shadow-2xs":"bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-neutral-700"}`,children:r==="all"?e==="vi"?"Tất cả":"All":r},r))]}),n.jsx("div",{className:"overflow-x-auto max-h-[560px] overflow-y-auto custom-scrollbar rounded-xl border border-gray-200 dark:border-neutral-800 overscroll-contain",children:n.jsxs("table",{className:"w-full text-left border-collapse text-xs",children:[n.jsx("thead",{className:"sticky top-0 z-10 shadow-xs",children:n.jsxs("tr",{className:"bg-gray-100/95 dark:bg-neutral-800/95 backdrop-blur-xs text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700",children:[n.jsx("th",{className:"py-2.5 px-3 font-bold w-12 text-center",children:"#"}),n.jsx("th",{className:"py-2.5 px-3 font-bold",children:"Biến (Key)"}),n.jsxs("th",{className:"py-2.5 px-3 font-bold",children:["Mã Token (","{...}",")"]}),n.jsx("th",{className:"py-2.5 px-3 font-bold",children:"Phân loại"}),n.jsx("th",{className:"py-2.5 px-3 font-bold",children:"Chủ sở hữu"}),n.jsx("th",{className:"py-2.5 px-3 font-bold",children:"Kiểu dữ liệu"}),n.jsx("th",{className:"py-2.5 px-3 font-bold",children:"Mô tả / Ý nghĩa"})]})}),n.jsx("tbody",{className:"divide-y divide-gray-100 dark:divide-gray-800 font-mono",children:b.length>0?b.map((r,t)=>n.jsxs("tr",{className:"hover:bg-gray-50/80 dark:hover:bg-white/[0.02] transition-colors group",children:[n.jsx("td",{className:"py-2.5 px-3 text-gray-400 font-sans text-center",children:t+1}),n.jsx("td",{className:"py-2.5 px-3 font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap",children:n.jsxs("div",{className:"flex items-center gap-1.5",children:[n.jsx("span",{children:r.key}),n.jsx("button",{type:"button",onClick:()=>T(r.key,`key-${r.key}`),title:"Sao chép tên biến",className:"p-1 rounded opacity-40 hover:opacity-100 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-all",children:y===`key-${r.key}`?n.jsx(A,{className:"w-3 h-3 text-emerald-500"}):n.jsx(w,{className:"w-3 h-3"})})]})}),n.jsx("td",{className:"py-2.5 px-3 whitespace-nowrap",children:r.token?n.jsxs("div",{className:"flex items-center gap-1.5",children:[n.jsx("span",{className:"font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-1.5 py-0.5 rounded border border-purple-200 dark:border-purple-800/50",children:r.token}),n.jsx("button",{type:"button",onClick:()=>T(r.token,`token-${r.key}`),title:"Sao chép mã token",className:"p-1 rounded opacity-40 hover:opacity-100 hover:bg-purple-50 dark:hover:bg-purple-900/30 text-purple-600 dark:text-purple-400 transition-all",children:y===`token-${r.key}`?n.jsx(A,{className:"w-3 h-3 text-emerald-500"}):n.jsx(w,{className:"w-3 h-3"})})]}):n.jsx("span",{className:"text-gray-300 dark:text-gray-700 font-sans",children:"—"})}),n.jsx("td",{className:"py-2.5 px-3 font-sans whitespace-nowrap",children:n.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700",children:r.category})}),n.jsx("td",{className:"py-2.5 px-3 font-sans whitespace-nowrap",children:(()=>{const o=r.owner||"hoso",N={hoso:"bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800",baogia:"bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800",hopdong:"bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",nas:"bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800"},v={hoso:"Hồ sơ",baogia:"Báo giá",hopdong:"Hợp đồng",nas:"NAS"};return n.jsxs("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-bold border ${N[o]||N.hoso}`,title:o,children:[v[o]||o," (",o,")"]})})()}),n.jsx("td",{className:"py-2.5 px-3 text-amber-600 dark:text-amber-400 font-semibold whitespace-nowrap",children:r.type}),n.jsx("td",{className:"py-2.5 px-3 font-sans text-gray-700 dark:text-gray-300 min-w-[240px]",children:r.description})]},r.key)):n.jsx("tr",{children:n.jsxs("td",{colSpan:7,className:"py-8 text-center text-gray-400 font-sans",children:[n.jsxs("p",{className:"font-semibold text-sm",children:['Không tìm thấy biến nào khớp với từ khóa "',d,'"']}),n.jsx("button",{type:"button",onClick:()=>{k(""),j("all"),I("all")},className:"mt-2 text-xs text-amber-600 hover:underline font-bold",children:"Xóa bộ lọc tìm kiếm"})]})})})]})})]}),m==="raw"&&n.jsxs("div",{className:"space-y-3",children:[n.jsxs("div",{className:"flex items-center justify-between",children:[n.jsxs("div",{className:"flex items-center gap-2 text-xs text-gray-500",children:[n.jsx(U,{className:"w-4 h-4 text-emerald-500"}),n.jsxs("span",{children:["Mã nguồn gốc: ",n.jsx("strong",{className:"text-gray-700 dark:text-gray-300",children:"shared/projectVariables.ts"})]})]}),n.jsxs("button",{type:"button",onClick:()=>T(B,"raw-source"),className:"px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all",children:[y==="raw-source"?n.jsx(A,{className:"w-3.5 h-3.5"}):n.jsx(w,{className:"w-3.5 h-3.5"}),n.jsx("span",{children:y==="raw-source"?"Đã sao chép mã nguồn!":"Sao chép toàn bộ code"})]})]}),n.jsx("div",{className:"relative rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950",children:n.jsx("pre",{className:"p-4 text-xs font-mono text-emerald-400/90 overflow-x-auto max-h-[600px] custom-scrollbar leading-relaxed",children:n.jsx("code",{children:B})})})]})]})]})]})})};export{fn as default};
