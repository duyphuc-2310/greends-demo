import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  Plus,
  Minus,
  Award,
  Layers,
  GraduationCap,
  Briefcase,
  X,
} from 'lucide-react';

const SERVICES_DATA = {
  'dao-tao': {
    slug: 'dao-tao',
    icon: GraduationCap,
    badgeVi: 'GRAPHISOFT LEARN PARTNER',
    badgeEn: 'GRAPHISOFT LEARN PARTNER',
    tabVi: 'Đào tạo BIM & Archicad',
    tabEn: 'BIM & Archicad Training',
    titleVi: 'Đào tạo BIM & Archicad Chuyên sâu',
    titleEn: 'Certified BIM & Archicad Training',
    descVi:
      'Chương trình đào tạo bài bản từ cơ bản đến nâng cao cho Kiến trúc sư, Kỹ sư và Doanh nghiệp theo giáo trình chuẩn Graphisoft Learn — thực hành trực tiếp trên dự án thực tế.',
    descEn:
      'Structured BIM & Archicad training from fundamentals to enterprise workflows following Graphisoft Learn standards with hands-on real projects.',
    heroImage: '/images/wp/services/train-vgu-1.jpg',
    heroGallery: [
      '/images/wp/services/train-vgu-1.jpg',
      '/images/wp/services/train-vgu-3.jpg',
      '/images/wp/services/train-vgu-4.jpg',
      '/images/wp/sections/train_1.jpg',
    ],
    heroBadge: 'Graphisoft Learn · Certified Training',
    leadType: 'training',
    highlightsVi: [
      'Giáo trình chuẩn Graphisoft từ cơ bản đến nâng cao',
      'Đào tạo trực tiếp tại văn phòng GreenDS hoặc In-house tại doanh nghiệp',
      'Thực hành quy trình OpenBIM, Teamwork BIMcloud & xuất hồ sơ thi công',
      'Cấp chứng nhận hoàn thành khóa học chính thức từ GreenDS',
    ],
    highlightsEn: [
      'Official Graphisoft curriculum from beginner to advanced',
      'Available as public classes or customized In-house corporate training',
      'Hands-on OpenBIM, BIMcloud Teamwork, and construction documentation',
      'Official GreenDS & Graphisoft completion certificate',
    ],
    statsVi: [
      { value: '10+ năm', label: 'Kinh nghiệm đào tạo BIM tại VN' },
      { value: '50+', label: 'Doanh nghiệp AEC đã chuyển giao' },
      { value: '100%', label: 'Thực hành trên mô hình dự án thật' },
      { value: 'Chứng chỉ', label: 'Hoàn thành khóa học chính thức' },
    ],
    statsEn: [
      { value: '10+ yrs', label: 'BIM training experience in Vietnam' },
      { value: '50+', label: 'AEC enterprises trained' },
      { value: '100%', label: 'Hands-on real project workshops' },
      { value: 'Certified', label: 'Official completion certificate' },
    ],
    modulesVi: [
      {
        title: 'Archicad Cơ bản & Dựng hình BIM',
        desc: 'Làm quen giao diện, công cụ Tường, Sàn, Mái, Cầu thang, Cửa, quản lý Layer/Story và xuất mặt bằng, mặt cắt chuẩn.',
      },
      {
        title: 'Archicad Nâng cao & Hồ sơ Thi công',
        desc: 'Tùy biến Profile phức hợp, GDL Library, Property & Classification, bóc tách khối lượng tự động và Layout Book chuyên nghiệp.',
      },
      {
        title: 'BIMcloud Teamwork & OpenBIM',
        desc: 'Thiết lập làm việc nhóm thời gian thực nhiều bộ môn, trao đổi dữ liệu IFC/BCF với Solibri, Catenda và Revit.',
      },
      {
        title: 'Đào tạo In-house cho Doanh nghiệp',
        desc: 'Thiết kế lộ trình riêng bám sát loại hình dự án (nhà cao tầng, biệt thự, công nghiệp) của từng văn phòng thiết kế.',
      },
    ],
    modulesEn: [
      {
        title: 'Archicad Fundamentals & BIM Modeling',
        desc: 'Master Walls, Slabs, Roofs, Stairs, Layers/Stories, and automated 2D plans, sections, and elevations.',
      },
      {
        title: 'Advanced Documentation & Scheduling',
        desc: 'Complex Profiles, Classifications & Properties, automated quantity takeoffs, and production Layout Books.',
      },
      {
        title: 'BIMcloud Teamwork & OpenBIM',
        desc: 'Real-time multi-user collaboration, IFC/BCF coordination with Solibri, Catenda, and Revit.',
      },
      {
        title: 'Customized Corporate In-house Training',
        desc: 'Tailored curriculum aligned with your firm’s building typology and delivery standards.',
      },
    ],
    stepsVi: [
      { step: '01', title: 'Khảo sát trình độ', desc: 'Đánh giá năng lực hiện tại và mục tiêu dự án của học viên / doanh nghiệp.' },
      { step: '02', title: 'Thiết kế lộ trình', desc: 'Xây dựng giáo trình và bài tập thực hành sát với nhu cầu thực tế.' },
      { step: '03', title: 'Đào tạo thực chiến', desc: 'Kỹ sư BIM trực tiếp hướng dẫn, sửa lỗi trên mô hình dự án.' },
      { step: '04', title: 'Đánh giá & Đồng hành', desc: 'Kiểm tra cuối khóa, cấp chứng nhận và hỗ trợ kỹ thuật sau đào tạo.' },
    ],
    stepsEn: [
      { step: '01', title: 'Skill Assessment', desc: 'Evaluate current team proficiency and project requirements.' },
      { step: '02', title: 'Tailored Syllabus', desc: 'Prepare practical exercises aligned with real project workflows.' },
      { step: '03', title: 'Hands-on Coaching', desc: 'Live instruction and model reviews by senior BIM engineers.' },
      { step: '04', title: 'Certification & Support', desc: 'Final evaluation, certification, and post-training technical Q&A.' },
    ],
    gallery: [
      '/images/wp/services/train-vgu-1.jpg',
      '/images/wp/services/train-vgu-3.jpg',
      '/images/wp/services/train-vgu-4.jpg',
      '/images/wp/services/train-workshop-2024.png',
      '/images/wp/services/train-catenda.png',
      '/images/wp/services/train-archicad-2.png',
      '/images/wp/sections/train_1.jpg',
      '/images/wp/sections/train_3.jpg',
      '/images/wp/sections/train_8.jpg',
    ],
    faqsEn: [
      {
        q: 'Can beginners without prior Archicad experience join the training?',
        a: 'Yes. Our foundational track covers BIM concepts, 3D modeling, and complete 2D documentation — ideal for AutoCAD/Revit users transitioning to Archicad.',
      },
      {
        q: 'Does GreenDS offer customized In-house corporate training?',
        a: 'Yes. We deliver on-site corporate training in HCMC, Hanoi, Da Nang, or live online nationwide, tailored to your firm’s real projects and standards.',
      },
      {
        q: 'Is post-training technical support included?',
        a: 'All graduates and corporate teams receive ongoing Q&A support from GreenDS BIM engineers as they apply Archicad on live projects.',
      },
    ],
    faqsVi: [
      {
        q: 'Người chưa từng dùng Archicad có tham gia khóa học được không?',
        a: 'Hoàn toàn được. Lộ trình cơ bản được thiết kế từ bước làm quen tư duy BIM, dựng hình 3D đến xuất bản vẽ 2D hoàn chỉnh, phù hợp cho cả sinh viên, kiến trúc sư quen AutoCAD/Revit chuyển sang.',
      },
      {
        q: 'GreenDS có đào tạo trực tiếp tại văn phòng doanh nghiệp (In-house) không?',
        a: 'Có. GreenDS nhận đào tạo In-house tại TP.HCM, Hà Nội hoặc trực tuyến trên toàn quốc, tùy biến nội dung theo bộ tiêu chuẩn bản vẽ và dự án thực tế của doanh nghiệp.',
      },
      {
        q: 'Học viên có được hỗ trợ sau khi kết thúc khóa học không?',
        a: 'Mọi học viên và doanh nghiệp đều được kỹ sư GreenDS hỗ trợ giải đáp vướng mắc kỹ thuật trong quá trình áp dụng vào dự án thực tế.',
      },
    ],
  },

  'gia-cong-ban-ve': {
    slug: 'gia-cong-ban-ve',
    icon: Layers,
    badgeVi: 'JAPAN & EU SHOP DRAWING',
    badgeEn: 'JAPAN & EU SHOP DRAWING',
    tabVi: 'Gia công Bản vẽ (Shop Drawing)',
    tabEn: 'BIM & Shop Drawing',
    titleVi: 'Gia công Bản vẽ & Mô hình BIM (Shop Drawing)',
    titleEn: 'BIM Modeling & Shop Drawing Outsourcing',
    descVi:
      'Đội ngũ kỹ sư BIM giàu kinh nghiệm triển khai mô hình 3D và hồ sơ bản vẽ kỹ thuật LOD 200–450 đạt tiêu chuẩn khắt khe của Nhật Bản và Châu Âu bằng Archicad & CADEWA.',
    descEn:
      'Experienced BIM engineering team delivering LOD 200–450 3D models and construction Shop Drawings to strict Japanese and European standards.',
    heroImage: '/images/wp/revslides/shop-drawing.jpg',
    heroBadge: 'LOD 200–450 · Archicad & CADEWA',
    leadType: 'outsourcing',
    highlightsVi: [
      'Triển khai hồ sơ Kiến trúc, Kết cấu & Cơ điện MEP chuẩn Nhật / Âu',
      'Độ chi tiết mô hình linh hoạt từ LOD 200 đến LOD 450',
      'Quy trình kiểm soát chất lượng đa lớp (QA/QC) trước khi bàn giao',
      'Cam kết bảo mật tuyệt đối dữ liệu bản vẽ theo thỏa thuận NDA',
    ],
    highlightsEn: [
      'Architecture, Structure & MEP Shop Drawings to Japan / EU standards',
      'Accurate BIM modeling from LOD 200 up to LOD 450',
      'Multi-stage QA/QC verification before every milestone delivery',
      'Strict NDA compliance and enterprise data security',
    ],
    statsVi: [
      { value: 'LOD 200–450', label: 'Độ chi tiết mô hình & Shop Drawing' },
      { value: 'JP / EU', label: 'Đáp ứng tiêu chuẩn Nhật & Châu Âu' },
      { value: '3 Bộ môn', label: 'Kiến trúc · Kết cấu · Cơ điện MEP' },
      { value: '100% NDA', label: 'Bảo mật tuyệt đối dữ liệu dự án' },
    ],
    statsEn: [
      { value: 'LOD 200–450', label: 'BIM & Shop Drawing detail level' },
      { value: 'JP / EU', label: 'Japanese & European standards' },
      { value: '3 Disciplines', label: 'Architecture · Structure · MEP' },
      { value: '100% NDA', label: 'Strict project data confidentiality' },
    ],
    modulesVi: [
      {
        title: 'Triển khai Hồ sơ Kiến trúc (Archicad)',
        desc: 'Dựng mô hình BIM hoàn chỉnh, xuất bản vẽ mặt bằng, mặt đứng, mặt cắt, chi tiết cấu tạo cửa, trần, vách và hoàn thiện nội thất.',
      },
      {
        title: 'Hồ sơ Cơ điện MEP (CADEWA / Archicad MEP)',
        desc: 'Triển khai bản vẽ Shop Drawing hệ thống HVAC, Cấp thoát nước, Điện, PCCC chuẩn kỹ thuật thi công Nhật Bản.',
      },
      {
        title: 'Kiểm tra Xung đột & Bóc tách Khối lượng',
        desc: 'Phối hợp mô hình liên bộ môn trên Solibri / BIMcloud, phát hiện sớm va chạm trước thi công và xuất bảng thống kê chính xác.',
      },
      {
        title: 'Scan-to-BIM & Hoàn công As-Built',
        desc: 'Chuyển đổi dữ liệu quét Point Cloud hoặc bản vẽ CAD 2D cũ thành mô hình BIM 3D đồng bộ phục vụ cải tạo và vận hành.',
      },
    ],
    modulesEn: [
      {
        title: 'Architectural Documentation (Archicad)',
        desc: 'Full BIM modeling and production of plans, elevations, sections, schedules, and construction details.',
      },
      {
        title: 'MEP Shop Drawings (CADEWA / Archicad)',
        desc: 'Detailed HVAC, Plumbing, Electrical, and Fire Protection shop drawings compliant with Japanese standards.',
      },
      {
        title: 'Clash Detection & Quantity Takeoffs',
        desc: 'Cross-discipline model coordination via Solibri / BIMcloud with accurate material schedules.',
      },
      {
        title: 'Scan-to-BIM & As-Built Modeling',
        desc: 'Convert Point Cloud scans or legacy 2D CAD drawings into accurate 3D BIM models.',
      },
    ],
    stepsVi: [
      { step: '01', title: 'Tiếp nhận yêu cầu & ký NDA', desc: 'Tiếp nhận hồ sơ đầu vào (CAD/PDF/IFC), tiêu chuẩn kỹ thuật và ký cam kết bảo mật NDA.' },
      { step: '02', title: 'Khảo sát & báo giá chi tiết', desc: 'Phân tích khối lượng, độ chi tiết LOD 200–450 và chốt tiến độ, chi phí minh bạch.' },
      { step: '03', title: 'Triển khai & kiểm soát QA/QC', desc: 'Dựng mô hình BIM 3D, rà soát xung đột, kích thước và quy chuẩn bản vẽ Nhật / Âu.' },
      { step: '04', title: 'Bàn giao & hỗ trợ hậu mãi', desc: 'Bàn giao file gốc (PLN/IFC/DWG/PDF) và đồng hành hiệu chỉnh nhanh theo phản hồi.' },
    ],
    stepsEn: [
      { step: '01', title: 'Brief & NDA Signing', desc: 'Receive input files (CAD/PDF/IFC), technical specs, and execute strict NDA.' },
      { step: '02', title: 'Scope Audit & Quote', desc: 'Assess deliverables, LOD 200–450 requirements, timeline, and transparent quotation.' },
      { step: '03', title: 'Production & QA/QC', desc: 'Develop BIM models and Shop Drawings with multi-stage clash and standard audits.' },
      { step: '04', title: 'Handover & Support', desc: 'Deliver native PLN/IFC/DWG/PDF sets with responsive post-delivery revision support.' },
    ],
    gallery: [
      { src: '/images/wp/sections/design_5.png', captionVi: 'Bản vẽ Shop Drawing kết cấu & móng', captionEn: 'Structural & Foundation Shop Drawing' },
      { src: '/images/wp/sections/design_6.png', captionVi: 'Chi tiết mặt cắt & cấu tạo kiến trúc', captionEn: 'Architectural Section & Construction Detail' },
      { src: '/images/wp/sections/design_8.png', captionVi: 'Hồ sơ triển khai mặt bằng kỹ thuật', captionEn: 'Technical Floor Plan Documentation' },
      { src: '/images/wp/sections/design_9.png', captionVi: 'Mô hình BIM 3D thi công tổng thể', captionEn: '3D Construction BIM Model' },
      { src: '/images/wp/sections/design_2.jpg', captionVi: 'Hệ thống MEP CADEWA chuẩn Nhật', captionEn: 'Japanese Standard MEP (CADEWA)' },
      { src: '/images/wp/sections/design_1.jpg', captionVi: 'Phối hợp liên bộ môn Archicad & MEP', captionEn: 'Archicad & MEP Multidiscipline Coordination' },
      { src: '/images/wp/services/shop-kineum.jpg', captionVi: 'Dự án cao tầng Kineum (LOD 400)', captionEn: 'Kineum High-Rise Project (LOD 400)' },
      { src: '/images/wp/services/shop-ace-bim.jpg', captionVi: 'Kiểm tra xung đột mô hình OpenBIM', captionEn: 'OpenBIM Clash Detection & QA/QC' },
      { src: '/images/wp/services/consult-bimcloud.jpg', captionVi: 'Cộng tác đám mây BIMcloud TeamWork', captionEn: 'BIMcloud Real-Time Collaboration' },
    ],
    faqsEn: [
      {
        q: 'Which platforms does GreenDS use for Shop Drawing outsourcing?',
        a: 'Our core platforms are Graphisoft Archicad (Architecture & Structure BIM) and CADEWA (Japanese-standard MEP), exporting seamlessly to IFC, DWG, RVT, and PDF.',
      },
      {
        q: 'What engagement models are available?',
        a: 'Clients can engage us on a fixed-scope project basis or retain a Dedicated BIM Team monthly to rapidly scale studio production capacity.',
      },
      {
        q: 'How is project confidentiality protected?',
        a: 'Every outsourcing engagement is covered by a strict corporate NDA with role-based internal file security.',
      },
    ],
    faqsVi: [
      {
        q: 'GreenDS nhận gia công bản vẽ trên những phần mềm nào?',
        a: 'Thế mạnh cốt lõi của đội ngũ GreenDS là Graphisoft Archicad (Kiến trúc & BIM) và CADEWA (Cơ điện MEP chuẩn Nhật), đồng thời hỗ trợ xuất đa định dạng IFC, DWG, RVT và PDF theo yêu cầu đối tác.',
      },
      {
        q: 'Tiến độ và hình thức hợp tác thuê ngoài ra sao?',
        a: 'Khách hàng có thể đặt hàng theo từng dự án trọn gói hoặc thuê nhân sự BIM chuyên trách (Dedicated Team) theo tháng để mở rộng nhanh năng lực phòng thiết kế.',
      },
      {
        q: 'Dữ liệu dự án có được đảm bảo bảo mật không?',
        a: 'Mọi dự án gia công đều ký kết cam kết bảo mật NDA, lưu trữ phân quyền chặt chẽ trên hệ thống nội bộ GreenDS.',
      },
    ],
  },

  'tu-van-trien-khai': {
    slug: 'tu-van-trien-khai',
    icon: Briefcase,
    badgeVi: 'ENTERPRISE BIM CONSULTING',
    badgeEn: 'ENTERPRISE BIM CONSULTING',
    tabVi: 'Tư vấn Triển khai BIM',
    tabEn: 'BIM Implementation',
    titleVi: 'Tư vấn Triển khai Quy trình BIM Doanh nghiệp',
    titleEn: 'Enterprise BIM Implementation Consulting',
    descVi:
      'Đồng hành cùng các công ty tư vấn thiết kế, tổng thầu và chủ đầu tư xây dựng chuẩn hóa quy trình OpenBIM, thiết lập Template công ty, hạ tầng BIMcloud và CDE theo ISO 19650.',
    descEn:
      'End-to-end BIM consulting for AEC firms, contractors, and owners: custom templates, BIMcloud setup, and ISO 19650 OpenBIM CDE workflows.',
    heroImage: '/images/wp/services/consult-ecosystem.jpg',
    heroGallery: [
      '/images/wp/services/consult-ecosystem.jpg',
      '/images/wp/services/consult-bimcloud.jpg',
      '/images/wp/services/train-vgu-1.jpg',
      '/images/wp/services/train-vgu-2.jpg',
    ],
    heroBadge: 'OpenBIM · BIMcloud · ISO 19650',
    leadType: 'quote',
    highlightsVi: [
      'Khảo sát quy trình hiện hữu & xây dựng Kế hoạch thực hiện BIM (BEP)',
      'Thiết kế bộ Archicad Template & Thư viện đối tượng chuẩn riêng cho công ty',
      'Triển khai hệ thống cộng tác BIMcloud & Môi trường dữ liệu chung Catenda CDE',
      'Cầm tay chỉ việc trên dự án Pilot đầu tiên đến khi đội ngũ làm chủ công nghệ',
    ],
    highlightsEn: [
      'Workflow audit & customized BIM Execution Plan (BEP)',
      'Bespoke Archicad company templates, favorites, and BIM libraries',
      'BIMcloud collaboration & Catenda OpenBIM CDE deployment',
      'On-project pilot coaching until your team achieves full autonomy',
    ],
    statsVi: [
      { value: 'ISO 19650', label: 'Quy trình chuẩn hóa OpenBIM / CDE' },
      { value: 'May đo', label: 'Bộ Template & Thư viện riêng' },
      { value: 'BIMcloud', label: 'Làm việc nhóm đa chi nhánh' },
      { value: 'Pilot 1-1', label: 'Đồng hành trực tiếp dự án đầu tiên' },
    ],
    statsEn: [
      { value: 'ISO 19650', label: 'Standardized OpenBIM / CDE workflows' },
      { value: 'Custom', label: 'Bespoke company templates & libraries' },
      { value: 'BIMcloud', label: 'Multi-office real-time teamwork' },
      { value: '1-1 Pilot', label: 'Direct coaching on first project' },
    ],
    modulesVi: [
      {
        title: 'Đánh giá Hiện trạng & Lộ trình Chuyển đổi BIM',
        desc: 'Phân tích quy trình thiết kế, nhân sự, phần mềm và hạ tầng hiện tại để đề xuất lộ trình đầu tư bản quyền & triển khai tiết kiệm nhất.',
      },
      {
        title: 'Xây dựng Bộ Template & Tiêu chuẩn BIM Công ty',
        desc: 'Chuẩn hóa Layer, Pen Set, Graphic Overrides, Classification, Khung tên bản vẽ và Bảng thống kê khối lượng tự động.',
      },
      {
        title: 'Thiết lập BIMcloud & Catenda Hub (CDE)',
        desc: 'Cài đặt máy chủ BIMcloud nội bộ hoặc SaaS, phân quyền người dùng và kết nối quy trình phê duyệt bản vẽ trên nền tảng đám mây.',
      },
      {
        title: 'Hỗ trợ Kỹ thuật & Kèm cặp Dự án Thí điểm (Pilot)',
        desc: 'Chuyên gia BIM của GreenDS đồng hành xuyên suốt dự án thực tế đầu tiên để xử lý phát sinh và tối ưu hiệu suất làm việc nhóm.',
      },
    ],
    modulesEn: [
      {
        title: 'BIM Readiness Audit & Roadmap',
        desc: 'Assess current workflows, team skills, and IT infrastructure for a cost-effective BIM rollout.',
      },
      {
        title: 'Company BIM Template & Standards',
        desc: 'Standardize Layers, Pen Sets, Graphic Overrides, Classifications, Title Blocks, and Schedules.',
      },
      {
        title: 'BIMcloud & Catenda CDE Setup',
        desc: 'Deploy BIMcloud Server/SaaS, user permissions, and ISO 19650 cloud approval workflows.',
      },
      {
        title: 'Pilot Project Coaching',
        desc: 'Dedicated GreenDS BIM specialists support your team live throughout the first pilot project.',
      },
    ],
    stepsVi: [
      { step: '01', title: 'Khảo sát & Tư vấn', desc: 'Làm việc với Ban Giám đốc & Chủ trì thiết kế để xác định mục tiêu.' },
      { step: '02', title: 'Chuẩn hóa Hệ thống', desc: 'Xây dựng bộ Template, quy ước đặt tên và thiết lập BIMcloud.' },
      { step: '03', title: 'Đào tạo & Chuyển giao', desc: 'Đào tạo đội ngũ áp dụng đúng bộ tiêu chuẩn mới của doanh nghiệp.' },
      { step: '04', title: 'Triển khai Dự án Pilot', desc: 'Đồng hành kiểm tra mô hình, tối ưu quy trình và nghiệm thu bàn giao.' },
    ],
    stepsEn: [
      { step: '01', title: 'Audit & Strategy', desc: 'Align with leadership and design leads on BIM KPIs.' },
      { step: '02', title: 'System Standardization', desc: 'Build custom templates, naming conventions, and BIMcloud.' },
      { step: '03', title: 'Team Onboarding', desc: 'Train staff on your company’s standardized BIM workflow.' },
      { step: '04', title: 'Pilot Execution', desc: 'Coach and review live models through project delivery.' },
    ],
    gallery: [
      { src: '/images/wp/services/train-workshop-2024.png', captionVi: 'Tư vấn & chuyển giao công nghệ BIM doanh nghiệp', captionEn: 'Enterprise BIM Consulting & Onboarding' },
      { src: '/images/wp/services/train-archicad-2.png', captionVi: 'Chuẩn hóa quy trình thiết kế đội ngũ KTS', captionEn: 'Architect Team Workflow Standardization' },
      { src: '/images/wp/services/consult-openbim-flow.png', captionVi: 'Sơ đồ quy trình OpenBIM & CDE (ISO 19650)', captionEn: 'OpenBIM & CDE Workflow (ISO 19650)', isDiagram: true },
      { src: '/images/wp/services/consult-kkh.jpg', captionVi: 'Triển khai dự án thí điểm (Pilot) thực tế', captionEn: 'Live Pilot Project Implementation' },
      { src: '/images/wp/services/shop-kineum.jpg', captionVi: 'Phối hợp mô hình 3D & Kiểm soát chất lượng', captionEn: '3D Model Coordination & QA/QC' },
      { src: '/images/wp/sections/design_8.png', captionVi: 'Chuẩn hóa hồ sơ bản vẽ & Bảng thống kê', captionEn: 'Standardized Drawings & Automated Schedules' },
    ],
    faqsEn: [
      {
        q: 'Do mid-sized AEC firms (10–30 staff) benefit from BIM implementation consulting?',
        a: 'Absolutely. Standardizing company templates and Teamwork rules early saves 30–40% of documentation and scheduling time while preventing multi-user errors.',
      },
      {
        q: 'How long does a typical BIM implementation roadmap take?',
        a: 'Typically 4 to 8 weeks for standards development, BIMcloud setup, and team training, followed by live coaching during your first pilot project.',
      },
      {
        q: 'Can GreenDS integrate Archicad with Revit or other disciplines?',
        a: 'Yes. We configure OpenBIM IFC/BCF workflows with Solibri and Catenda Hub for seamless multi-software coordination.',
      },
    ],
    faqsVi: [
      {
        q: 'Doanh nghiệp quy mô vừa và nhỏ (10–30 nhân sự) có cần tư vấn triển khai BIM không?',
        a: 'Rất cần thiết. Chuẩn hóa bộ Template và quy trình làm việc nhóm ngay từ đầu giúp đội ngũ 10–30 người tiết kiệm 30–40% thời gian dàn trang, thống kê và tránh sai sót khi phối hợp nhiều kiến trúc sư.',
      },
      {
        q: 'Thời gian triển khai một gói tư vấn & chuyển giao thường kéo dài bao lâu?',
        a: 'Trung bình từ 4 đến 8 tuần cho giai đoạn xây dựng tiêu chuẩn, đào tạo và thiết lập BIMcloud, sau đó GreenDS tiếp tục đồng hành hỗ trợ trong dự án thí điểm đầu tiên.',
      },
      {
        q: 'GreenDS có hỗ trợ tích hợp giữa Archicad với Revit hoặc các phần mềm khác không?',
        a: 'Có. GreenDS tư vấn quy trình OpenBIM chuẩn IFC/BCF kết hợp Solibri và Catenda Hub để phối hợp mượt mà giữa các bộ môn dùng phần mềm khác nhau.',
      },
    ],
  },
};

export default function ServicePage({ lang }) {
  const { slug } = useParams();
  const s = SERVICES_DATA[slug] || SERVICES_DATA['dao-tao'];
  const [openFaq, setOpenFaq] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const heroImages = s.heroGallery || [s.heroImage, ...s.gallery.slice(0, 3).map((g) => (typeof g === 'string' ? g : g.src))];

  useEffect(() => {
    setOpenFaq(0);
    setHeroIdx(0);
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((i) => (i + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slug, heroImages.length]);

  const highlights = lang === 'vi' ? s.highlightsVi : s.highlightsEn;
  const stats = lang === 'vi' ? s.statsVi : s.statsEn;
  const modules = lang === 'vi' ? s.modulesVi : s.modulesEn;
  const steps = lang === 'vi' ? s.stepsVi : s.stepsEn;
  const faqs = lang === 'vi' ? s.faqsVi : s.faqsEn || s.faqsVi;
  const quoteLink = `/bao-gia?type=${s.leadType || 'quote'}`;

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* 1. BREADCRUMB + SERVICE SWITCHER */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <Link to="/" className="hover:text-[#16A34A]">{lang === 'vi' ? 'Trang chủ' : 'Home'}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'Dịch vụ' : 'Services'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-900">{lang === 'vi' ? s.tabVi : s.tabEn}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {Object.values(SERVICES_DATA).map((item) => {
              const active = item.slug === s.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/dich-vu/${item.slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#14532D] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-green-50 hover:text-[#14532D]'
                  }`}
                >
                  {lang === 'vi' ? item.tabVi : item.tabEn}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. NATURAL BORDERLESS HERO SECTION */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
              <Award className="w-4 h-4" />
              <span>{lang === 'vi' ? s.badgeVi : s.badgeEn}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
              {lang === 'vi' ? s.titleVi : s.titleEn}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {lang === 'vi' ? s.descVi : s.descEn}
            </p>

            <div className="space-y-2.5 pt-1">
              {highlights.map((pt) => (
                <div key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                to={quoteLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'Đăng ký tư vấn dịch vụ' : 'Request Consultation'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:0903877966"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:border-[#14532D] text-slate-800 hover:text-[#14532D] text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#16A34A]" />
                <span>0903 877 966</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative group">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl bg-slate-100">
              {heroImages.map((imgSrc, idx) => {
                const active = heroIdx === idx;
                return (
                  <div
                    key={imgSrc + idx}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${
                      active ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${lang === 'vi' ? s.titleVi : s.titleEn} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}

              {/* Subtle bottom gradient for controls readability */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/45 to-transparent z-20" />

              {/* Prev / Next Arrows */}
              <button
                onClick={() => setHeroIdx((i) => (i - 1 + heroImages.length) % heroImages.length)}
                aria-label="Ảnh trước"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setHeroIdx((i) => (i + 1) % heroImages.length)}
                aria-label="Ảnh sau"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Progress Dots (Bottom-Left) */}
              <div className="absolute bottom-4 left-4 z-30 flex items-center gap-1.5">
                {heroImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      heroIdx === idx ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80 w-2'
                    }`}
                  />
                ))}
              </div>

              {/* Badge (Bottom-Right) */}
              <div className="absolute bottom-3.5 right-4 z-30 rounded-xl bg-slate-950/70 backdrop-blur-md text-white px-3.5 py-1.5 text-xs font-semibold">
                {s.heroBadge}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPEN METRICS STRIP */}
      <section className="py-8 border-y border-slate-200/80 dark:border-emerald-500/15 bg-white/70 dark:bg-emerald-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((st) => (
            <div key={st.value} className="border-l-2 border-[#16A34A] dark:border-emerald-400 pl-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D] dark:text-emerald-400">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 2-COLUMN EDITORIAL DETAILS + STICKY CONTACT SIDEBAR */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left 8 Columns: Open Editorial Layout (Zero Heavy Boxes) */}
          <div className="lg:col-span-8 space-y-14">
            {/* Service Scope — Clean Hairline Columns */}
            <div className="space-y-7">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'NỘI DUNG TRIỂN KHAI' : 'SERVICE SCOPE'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Hạng mục chuyên môn tại GreenDS' : 'Core Deliverables'}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
                {modules.map((mod, idx) => (
                  <div key={mod.title} className="pt-5 border-t border-slate-300/80 space-y-2">
                    <div className="text-xs font-extrabold tracking-wider text-[#16A34A]">0{idx + 1}</div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{mod.title}</h3>
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{mod.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Step Delivery Workflow — Open Connected Steps */}
            <div className="space-y-7 pt-4 border-t border-slate-200/80">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'QUY TRÌNH LÀM VIỆC' : 'WORKFLOW'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Quy trình triển khai chuẩn hóa' : 'Standardized Delivery Process'}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {steps.map((st, idx) => (
                  <div key={st.step} className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-[#14532D] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {st.step}
                      </span>
                      {idx < steps.length - 1 && (
                        <div className="flex-1 border-t border-emerald-500/25 hidden lg:block" />
                      )}
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base pt-1">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Natural Asymmetric Photo Gallery (Zero Borders) */}
            <div className="space-y-6 pt-4 border-t border-slate-200/80">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-1.5">
                  {lang === 'vi' ? 'HÌNH ẢNH THỰC TẾ' : 'PROJECT & TRAINING GALLERY'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Hoạt động & Sản phẩm triển khai' : 'Real Activities & Outputs'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                {s.gallery.map((item, i) => {
                  const imgSrc = typeof item === 'string' ? item : item.src;
                  const cap = typeof item === 'string' ? '' : lang === 'vi' ? item.captionVi : item.captionEn;
                  const isDiagram = typeof item !== 'string' && !!item.isDiagram;
                  const totalImgs = s.gallery.length;
                  const spanClass =
                    totalImgs === 9 || totalImgs === 6
                      ? 'sm:col-span-4'
                      : totalImgs === 3
                      ? i === 0
                        ? 'sm:col-span-12 aspect-[21/9]'
                        : 'sm:col-span-6 aspect-[16/10]'
                      : totalImgs === 4
                      ? 'sm:col-span-6 aspect-[16/10]'
                      : 'sm:col-span-4 aspect-[4/3]';
                  const imgAspect = totalImgs === 9 || totalImgs === 6 ? 'aspect-[4/3]' : 'h-full';
                  return (
                    <button
                      type="button"
                      key={imgSrc + i}
                      onClick={() => setLightboxIdx(i)}
                      className={`group text-left rounded-2xl overflow-hidden shadow-sm cursor-pointer bg-white/95 dark:bg-slate-100/95 p-1.5 ring-1 ring-slate-200/80 dark:ring-emerald-500/25 flex flex-col ${spanClass}`}
                    >
                      <div className={`relative w-full overflow-hidden rounded-xl ${imgAspect} ${isDiagram ? 'bg-white p-2' : ''}`}>
                        <img
                          src={imgSrc}
                          alt={cap || `${s.titleVi} ${i + 1}`}
                          className={`w-full h-full ${isDiagram ? 'object-contain' : 'object-cover group-hover:scale-105'} transition-transform duration-700 ease-out`}
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/15 transition-colors" />
                      </div>
                      {cap && (
                        <div className="px-2 pt-2 pb-1 text-[11px] font-bold text-slate-700 truncate">
                          {cap}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FAQ Accordion — Clean Hairline Dividers */}
            <div className="space-y-5 pt-4 border-t border-slate-200/80">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'vi' ? 'Câu hỏi thường gặp' : 'Frequently Asked Questions'}
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-[#14532D] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#16A34A] shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="pb-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky Contact Card (Unified with LeadFormPage) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white dark:bg-[#0D2116] rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 shadow-sm p-5 space-y-4">
              <div className="border-b border-slate-100 dark:border-emerald-500/15 pb-3">
                <div className="text-xs font-bold uppercase tracking-widest text-[#16A34A] mb-0.5">
                  GreenDS BIM Services
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'vi' ? 'Tư vấn & Báo giá Dịch vụ' : 'Service Consultation'}
                </h3>
              </div>

              <div className="space-y-2.5 text-sm">
                <a
                  href="tel:+84903877966"
                  className="flex items-center gap-2.5 font-bold text-[#14532D] dark:text-emerald-400 hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Hotline: +84 903 877 966</span>
                </a>
                <a
                  href="https://zalo.me/0903877966"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 font-bold text-sky-600 dark:text-sky-400 hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Zalo OA: 0903 877 966</span>
                </a>
                <a
                  href="mailto:info@greends.com.vn"
                  className="flex items-center gap-2.5 font-semibold text-slate-700 dark:text-slate-200 hover:text-[#16A34A]"
                >
                  <Mail className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Email: info@greends.com.vn</span>
                </a>
              </div>

              <Link
                to={quoteLink}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14532D] hover:bg-[#16A34A] text-white font-bold text-sm transition-colors shadow-sm"
              >
                <span>{lang === 'vi' ? 'Đăng ký tư vấn ngay' : 'Request Service Quote'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {lightboxIdx !== null && (() => {
        const curItem = s.gallery[lightboxIdx];
        const curSrc = typeof curItem === 'string' ? curItem : curItem?.src;
        const curCap = typeof curItem === 'string' ? '' : lang === 'vi' ? curItem?.captionVi : curItem?.captionEn;
        return (
          <div
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 gap-3"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Đóng"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i - 1 + s.gallery.length) % s.gallery.length);
              }}
              aria-label="Ảnh trước"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <img
              src={curSrc}
              alt={curCap || `${s.titleVi} ${lightboxIdx + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain bg-white"
            />
            {curCap && (
              <div onClick={(e) => e.stopPropagation()} className="px-4 py-1.5 rounded-full bg-white/10 text-white text-xs sm:text-sm font-bold">
                {curCap} ({lightboxIdx + 1}/{s.gallery.length})
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i + 1) % s.gallery.length);
              }}
              aria-label="Ảnh sau"
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        );
      })()}
    </div>
  );
}
