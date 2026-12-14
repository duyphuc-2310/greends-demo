import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const LEADS_JSON = path.join(DATA_DIR, 'leads.json');
const LEADS_CSV = path.join(DATA_DIR, 'leads.csv');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function daysAgo(days, hoursOffset = 2) {
  const d = new Date(Date.now() - days * 86400000 - hoursOffset * 3600000);
  return d.toISOString();
}

const DEMO_LEADS = [
  // 1. Mới tiếp nhận (new) — 2 deals
  {
    leadId: 'GDS-261214-1001',
    createdAt: daysAgo(0, 1),
    status: 'new',
    fullName: 'KTS. Nguyễn Minh Quân',
    phone: '0908 412 889',
    email: 'quan.nguyen@kientrucanphat.vn',
    company: 'Công ty TNHH Tư vấn Kiến trúc An Phát',
    taxCode: '0315849201',
    product: 'archicad, enscape',
    products: ['archicad', 'enscape'],
    requestType: 'quote',
    estimatedValue: 85000000,
    assignedTo: 'Bộ phận Sale / Kinh doanh',
    priority: 3,
    customerEmailSent: false,
    notes: '[Số lượng license dự kiến: 2–5]\nCần báo giá gói Archicad Collaborate + Enscape cho đội thiết kế 4 KTS tại Q.3 TP.HCM.',
    internalNote: 'Khách cần triển khai trong tháng này, ưu tiên gọi sớm.',
    source: 'web',
  },
  {
    leadId: 'GDS-261214-1002',
    createdAt: daysAgo(0, 4),
    status: 'new',
    fullName: 'KS. Trần Hoàng Nam',
    phone: '0913 775 204',
    email: 'nam.tran@diakythuatmiennam.com.vn',
    company: 'Công ty CP Tư vấn Nền móng & Hạ tầng Miền Nam',
    taxCode: '0314209876',
    product: 'geo5, zwcad',
    products: ['geo5', 'zwcad'],
    requestType: 'trial',
    estimatedValue: 45000000,
    assignedTo: '',
    priority: 2,
    customerEmailSent: false,
    notes: '[Hệ điều hành: Windows]\nĐăng ký dùng thử bộ module hố đào sâu FEM của GEO5 2026 và ZWCAD.',
    internalNote: '',
    source: 'web',
  },

  // 2. Đang tư vấn (contacted) — 2 deals
  {
    leadId: 'GDS-261213-2001',
    createdAt: daysAgo(1, 3),
    status: 'contacted',
    fullName: 'Lê Thị Thu Hà',
    phone: '0989 234 510',
    email: 'ha.le@thinhvuongcons.vn',
    company: 'Công ty CP Xây dựng & Kết cấu Thịnh Vượng',
    taxCode: '0106823491',
    product: 'zwcad',
    products: ['zwcad'],
    requestType: 'quote',
    estimatedValue: 62000000,
    assignedTo: 'Bộ phận Sale / Kinh doanh',
    priority: 2,
    customerEmailSent: true,
    notes: '[Số lượng license dự kiến: 6–10]\nChuyển đổi 8 máy CAD sang ZWCAD 2026 bản quyền vĩnh viễn Network Floating.',
    internalNote: 'Đã demo chạy thử file DWG 45MB & Lisp nội bộ, khách hài lòng.',
    source: 'web',
  },
  {
    leadId: 'GDS-261212-2002',
    createdAt: daysAgo(2, 5),
    status: 'contacted',
    fullName: 'KTS. Phạm Gia Huy',
    phone: '0909 556 712',
    email: 'huy.pham@saigonstudio.vn',
    company: 'Saigon Urban Design Studio',
    taxCode: '0316901124',
    product: 'veras, enscape',
    products: ['veras', 'enscape'],
    requestType: 'training',
    estimatedValue: 25000000,
    assignedTo: 'Bộ phận Sale / Kinh doanh',
    priority: 1,
    customerEmailSent: true,
    notes: 'Tư vấn khóa đào tạo AI Visualization với Veras AI & Enscape cho nhóm Concept 6 người.',
    internalNote: 'Đang chốt lịch đào tạo In-house vào cuối tuần.',
    source: 'manual',
  },

  // 3. Đã gửi báo giá (quoted) — 2 deals
  {
    leadId: 'GDS-261210-3001',
    createdAt: daysAgo(4, 2),
    status: 'quoted',
    fullName: 'Ông Võ Thanh Tùng',
    phone: '0903 618 450',
    email: 'tung.vo@daiphucgroup.vn',
    company: 'Tập đoàn Đầu tư & Xây dựng Đại Phúc',
    taxCode: '0309124578',
    product: 'archicad, solibri, bimcloud',
    products: ['archicad', 'solibri', 'bimcloud'],
    requestType: 'quote',
    estimatedValue: 180000000,
    assignedTo: 'Ban Giám đốc',
    priority: 3,
    customerEmailSent: true,
    notes: '[Số lượng license dự kiến: >10]\nTriển khai gói OpenBIM Enterprise Suite (Archicad Collaborate + Solibri Office + BIMcloud SaaS) cho Ban QLDA.',
    internalNote: 'Đã gửi báo giá chính thức + hồ sơ năng lực VAT, chờ HĐQT duyệt thứ 5.',
    source: 'web',
  },
  {
    leadId: 'GDS-261209-3002',
    createdAt: daysAgo(5, 3),
    status: 'quoted',
    fullName: 'KTS. Đặng Quốc Bảo',
    phone: '0938 119 602',
    email: 'bao.dang@hoanggiabim.vn',
    company: 'Công ty TNHH Thiết kế Hoàng Gia BIM',
    taxCode: '0401982345',
    product: 'archicad',
    products: ['archicad'],
    requestType: 'outsourcing',
    estimatedValue: 95000000,
    assignedTo: 'Bộ phận Sale / Kinh doanh',
    priority: 2,
    customerEmailSent: true,
    notes: 'Thuê gia công Shop Drawing kiến trúc & MEP chuẩn Nhật (LOD 400) cho tổ hợp thương mại Đà Nẵng.',
    internalNote: 'Đã ký NDA và gửi báo giá chi tiết 2 giai đoạn.',
    source: 'web',
  },

  // 4. Đã chốt hợp đồng (won) — 2 deals
  {
    leadId: 'GDS-261207-4001',
    createdAt: daysAgo(7, 2),
    status: 'won',
    fullName: 'Bà Nguyễn Thị Mai Lan',
    phone: '0902 884 319',
    email: 'lan.nguyen@nhatvietarch.com.vn',
    company: 'Công ty Liên doanh Kiến trúc Nhật – Việt',
    taxCode: '0312776543',
    product: 'archicad, enscape',
    products: ['archicad', 'enscape'],
    requestType: 'quote',
    estimatedValue: 145000000,
    assignedTo: 'Ban Giám đốc',
    priority: 3,
    customerEmailSent: true,
    notes: '[Số lượng license dự kiến: 6–10]\nNâng cấp 6 license Archicad 29 Collaborate & 4 license Enscape 4 kèm khóa chuyển giao.',
    internalNote: 'Đã ký hợp đồng, xuất hóa đơn VAT & bàn giao License thành công.',
    source: 'web',
  },
  {
    leadId: 'GDS-261206-4002',
    createdAt: daysAgo(8, 4),
    status: 'won',
    fullName: 'KS. Huỳnh Tấn Đạt',
    phone: '0918 442 901',
    email: 'dat.huynh@mecvietnam.vn',
    company: 'Công ty CP Cơ điện & Xây lắp MEC Việt Nam',
    taxCode: '0313904512',
    product: 'solibri, zwcad',
    products: ['solibri', 'zwcad'],
    requestType: 'quote',
    estimatedValue: 78000000,
    assignedTo: 'Bộ phận Sale / Kinh doanh',
    priority: 2,
    customerEmailSent: true,
    notes: '[Số lượng license dự kiến: 2–5]\nTrang bị Solibri Office kiểm tra xung đột MEP + 3 bản ZWCAD 2026.',
    internalNote: 'Hoàn tất thanh toán đợt 1 và kích hoạt bản quyền.',
    source: 'web',
  },
];

function csvEsc(v) {
  return `"${String(v ?? '').replace(/"/g, '""')}"`;
}

fs.writeFileSync(LEADS_JSON, JSON.stringify(DEMO_LEADS, null, 2), 'utf8');
const header = 'leadId,createdAt,status,fullName,phone,email,company,taxCode,product,requestType,estimatedValue,assignedTo,notes,internalNote\n';
const rows = DEMO_LEADS.map((l) =>
  [
    l.leadId,
    l.createdAt,
    l.status,
    l.fullName,
    l.phone,
    l.email,
    l.company,
    l.taxCode,
    l.product,
    l.requestType,
    l.estimatedValue,
    l.assignedTo,
    l.notes,
    l.internalNote,
  ]
    .map(csvEsc)
    .join(',')
).join('\n');
fs.writeFileSync(LEADS_CSV, '\uFEFF' + header + rows + '\n', 'utf8');

console.log(`✓ Seeded ${DEMO_LEADS.length} realistic B2B demo leads across 4 Kanban columns into ${LEADS_JSON}`);
