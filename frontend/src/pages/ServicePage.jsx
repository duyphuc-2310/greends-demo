import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cpu,
  FileCheck2,
  GraduationCap,
  Headphones,
  Layers,
  Laptop,
  Quote,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import HeroArcFrame from '../components/ui/HeroArcFrame';
import RevealOnScroll from '../components/ui/RevealOnScroll';

const SERVICE_TABS = [
  { slug: 'tong-quan', path: '/dich-vu', labelVi: 'Tổng quan Dịch vụ', labelEn: 'All Services' },
  { slug: 'tu-van-trien-khai', path: '/dich-vu/tu-van-trien-khai', labelVi: 'Tư vấn BIM', labelEn: 'BIM Consulting' },
  { slug: 'dao-tao', path: '/dich-vu/dao-tao', labelVi: 'Đào tạo', labelEn: 'Training' },
  { slug: 'gia-cong-ban-ve', path: '/dich-vu/gia-cong-ban-ve', labelVi: 'Gia công & Hỗ trợ', labelEn: 'Shop Drawing & Support' },
];

const SERVICES_CONTENT = {
  'tong-quan': {
    slug: 'tong-quan',
    leadType: 'quote',
    breadcrumbVi: 'Dịch vụ',
    breadcrumbEn: 'Services',
    heroLightVi: 'Đồng hành chuyển đổi BIM',
    heroBoldVi: 'bài bản & hiệu quả thực chiến',
    heroLightEn: 'Enterprise BIM Services',
    heroBoldEn: 'built for measurable delivery',
    heroDescVi:
      'Từ tư vấn lộ trình OpenBIM, đào tạo chuyên sâu theo giáo trình hãng đến gia công bản vẽ tiêu chuẩn quốc tế — GreenDS giúp doanh nghiệp AEC làm chủ công nghệ bền vững.',
    heroDescEn:
      'From OpenBIM roadmaps and vendor-aligned corporate training to international shop drawing production — GreenDS empowers AEC teams with measurable results.',
    heroCtaPrimaryVi: 'Nhận tư vấn lộ trình',
    heroCtaPrimaryEn: 'Get a Custom Roadmap',
    heroCtaSecondaryVi: 'Xem chương trình',
    heroCtaSecondaryEn: 'Explore Programs',
    heroImage: '/images/wp/services/train-vgu-1.jpg',
    heroImageAltVi: 'Đội ngũ chuyên gia GreenDS đào tạo & tư vấn BIM thực tế',
    heroImageAltEn: 'GreenDS specialists delivering hands-on BIM training',
    heroCaptionVi: 'Graphisoft Official Partner · Việt Nam',
    heroCaptionEn: 'Graphisoft Official Partner · Vietnam',

    coreEyebrowVi: 'GIÁ TRỊ CỐT LÕI',
    coreEyebrowEn: 'CORE VALUE',
    coreTitleVi: 'Chuyển hóa công nghệ BIM thành năng lực cạnh tranh của doanh nghiệp',
    coreTitleEn: 'Turning BIM technology into a lasting competitive advantage',
    coreImage: '/images/wp/services/consult-ecosystem.jpg',
    coreImageAltVi: 'Hệ sinh thái giải pháp và dịch vụ BIM tại GreenDS',
    coreImageAltEn: 'GreenDS BIM consulting and ecosystem deployment',
    coreP1Vi:
      'Phần mềm bản quyền chỉ là điểm khởi đầu. Để dự án thực sự giảm sai sót và rút ngắn tiến độ, doanh nghiệp cần quy trình chuẩn hóa, đội ngũ sử dụng thành thạo và kênh hỗ trợ kỹ thuật kịp thời.',
    coreP1En:
      'Licensed software is only the starting point. Reducing rework and accelerating delivery requires standardized workflows, skilled teams, and responsive technical guidance.',
    coreP2Vi:
      'Với hơn 10 năm kinh nghiệm triển khai thực tế tại Việt Nam, GreenDS thiết kế dịch vụ theo đúng đặc thù từng văn phòng kiến trúc, tư vấn kết cấu và tổng thầu xây dựng.',
    coreP2En:
      'With over 10 years of local AEC implementation experience, GreenDS tailors every engagement to the exact project typology of architecture studios, consultants, and contractors.',
    coreMetricsVi: [
      { value: '10+ năm', label: 'Kinh nghiệm triển khai AEC' },
      { value: '50+', label: 'Doanh nghiệp đã đồng hành' },
      { value: '15+', label: 'Hệ sinh thái phần mềm chuẩn' },
    ],
    coreMetricsEn: [
      { value: '10+ yrs', label: 'AEC implementation track record' },
      { value: '50+', label: 'Enterprise clients served' },
      { value: '15+', label: 'Authorized AEC platforms' },
    ],

    formatEyebrowVi: 'HỆ SINH THÁI DỊCH VỤ',
    formatEyebrowEn: 'SERVICE PILLARS',
    formatTitleVi: '3 mảng dịch vụ cốt lõi đồng hành trọn vòng đời dự án',
    formatTitleEn: '3 core service pillars across the full project lifecycle',
    formats: [
      {
        icon: Compass,
        titleVi: 'Tư vấn & Triển khai BIM (OpenBIM)',
        titleEn: 'BIM Consulting & OpenBIM',
        descVi:
          'Xây dựng BEP chuẩn ISO 19650, chuẩn hóa Template, triển khai BIMcloud Teamwork và dự án thí điểm 1-1 cùng chuyên gia.',
        descEn:
          'ISO 19650 BEP design, firm-wide templates, BIMcloud Teamwork deployment, and 1-on-1 pilot mentoring.',
        to: '/dich-vu/tu-van-trien-khai',
      },
      {
        icon: GraduationCap,
        titleVi: 'Đào tạo Doanh nghiệp & Cá nhân',
        titleEn: 'Corporate & Individual Training',
        descVi:
          'Giáo trình chuẩn Graphisoft Learn từ cơ bản đến nâng cao, đào tạo In-house theo dự án thật hoặc lớp trực tuyến linh hoạt.',
        descEn:
          'Graphisoft Learn aligned curricula from fundamentals to enterprise workflows — In-house or live online.',
        to: '/dich-vu/dao-tao',
      },
      {
        icon: Wrench,
        titleVi: 'Gia công Bản vẽ & Hỗ trợ Kỹ thuật',
        titleEn: 'Shop Drawing & Technical Support',
        descVi:
          'Dựng mô hình BIM LOD 300–400, triển khai hồ sơ thi công chuẩn Nhật/Âu và hỗ trợ tối ưu quy trình kỹ thuật dài hạn.',
        descEn:
          'LOD 300–400 BIM modeling, Japan/EU-grade shop drawings, and ongoing workflow optimization support.',
        to: '/dich-vu/gia-cong-ban-ve',
      },
    ],

    topicsTitleVi: 'Các chuyên đề & giải pháp trọng tâm',
    topicsTitleEn: 'Key Solutions & Technical Tracks',
    topicsSubVi: 'Phủ trọn bộ công cụ BIM, CAD, Render và Hạ tầng do GreenDS phân phối chính thức.',
    topicsSubEn: 'Covering the full BIM, CAD, visualization, and engineering suite authorized by GreenDS.',
    topics: [
      {
        titleVi: 'Archicad & OpenBIM (IFC / BCF)',
        titleEn: 'Archicad & OpenBIM (IFC / BCF)',
        descVi: 'Thiết kế kiến trúc BIM toàn diện, xuất hồ sơ thi công tự động và phối hợp liên bộ môn chuẩn mở.',
        descEn: 'End-to-end architectural BIM authoring, automated construction documentation, and open IFC/BCF coordination.',
      },
      {
        titleVi: 'Enscape & D5 Render',
        titleEn: 'Enscape & D5 Render',
        descVi: 'Diễn họa thời gian thực kết nối trực tiếp mô hình BIM, tối ưu vật liệu ánh sáng và trình diễn VR cho chủ đầu tư.',
        descEn: 'Real-time visualization synced live with BIM models, lighting mastery, and client VR walkthroughs.',
      },
      {
        titleVi: 'Solibri & Catenda (CDE)',
        titleEn: 'Solibri & Catenda (CDE)',
        descVi: 'Kiểm tra xung đột tự động QA/QC theo bộ quy tắc và quản lý dữ liệu dự án tập trung trên nền tảng CDE.',
        descEn: 'Rule-based automated model checking (QA/QC) and centralized OpenBIM Common Data Environment.',
      },
      {
        titleVi: 'ZWCAD Chuẩn DWG',
        titleEn: 'ZWCAD DWG Workflows',
        descVi: 'Chuyển đổi liền mạch bản vẽ 2D/3D chuẩn DWG, thiết lập bộ chuẩn Layer/Block và tự động hóa LISP cho doanh nghiệp.',
        descEn: 'Seamless 2D/3D DWG transition, CAD standards setup, and custom LISP productivity workflows.',
      },
      {
        titleVi: 'GEO5 Địa kỹ thuật & Hạ tầng',
        titleEn: 'GEO5 Geotechnical Engineering',
        descVi: 'Phân tích ổn định mái dốc, tường chắn, móng cọc và hố đào sâu theo tiêu chuẩn tính toán quốc tế.',
        descEn: 'Slope stability, retaining structures, pile foundations, and deep excavation analysis workflows.',
      },
      {
        titleVi: 'BIMcloud & Tiêu chuẩn ISO 19650',
        titleEn: 'BIMcloud & ISO 19650 Standards',
        descVi: 'Thiết lập máy chủ cộng tác thời gian thực, phân quyền nhóm dự án và xây dựng quy chuẩn bàn giao BIM.',
        descEn: 'Real-time Teamwork server setup, project permissions, and standardized BIM delivery governance.',
      },
    ],

    midCtaTitleVi: 'Sẵn sàng nâng chuẩn quy trình BIM cho doanh nghiệp?',
    midCtaTitleEn: 'Ready to elevate your enterprise BIM workflow?',
    midCtaDescVi: 'Đội ngũ chuyên gia GreenDS sẽ khảo sát nhanh hiện trạng và đề xuất lộ trình phù hợp ngân sách.',
    midCtaDescEn: 'Our BIM specialists will assess your current workflow and recommend a pragmatic roadmap.',
    midCtaBtnVi: 'Trao đổi với chuyên gia',
    midCtaBtnEn: 'Talk to a Specialist',

    expertEyebrowVi: 'ĐỘI NGŨ CHUYÊN GIA THỰC CHIẾN',
    expertEyebrowEn: 'PRACTICAL FIELD EXPERTS',
    expertTitleVi: 'Đồng hành cùng chuyên gia triển khai dự án thực tế',
    expertTitleEn: 'Guided by practitioners with real project delivery experience',
    expertBulletsVi: [
      'Đội ngũ kỹ sư và kiến trúc sư được đào tạo, cấp chứng nhận trực tiếp từ Graphisoft & các hãng quốc tế.',
      'Am hiểu sâu quy chuẩn hồ sơ thiết kế, nghiệm thu và đặc thù vận hành của doanh nghiệp AEC tại Việt Nam.',
      'Triển khai bám sát dự án thật thay vì lý thuyết chung chung — bàn giao bộ Template dùng ngay.',
      'Hỗ trợ kỹ thuật trực tiếp qua Hotline, Zalo OA và trực tuyến trong suốt quá trình vận hành.',
    ],
    expertBulletsEn: [
      'Architects and engineers trained and certified directly by Graphisoft and global software vendors.',
      'Deep familiarity with Vietnam construction documentation standards and local AEC delivery realities.',
      'Hands-on execution on live projects — delivering ready-to-use templates and clear SOPs.',
      'Responsive ongoing technical support via Hotline, Zalo OA, and online sessions post-handover.',
    ],
    expertClosingVi: 'Chúng tôi đo lường thành công bằng hiệu suất triển khai thực tế của đội ngũ bạn sau bàn giao.',
    expertClosingEn: 'We measure success by your team’s real production velocity after handover.',
    expertImage: '/images/team/greends-team-ignite-full.jpg',
    expertImageAltVi: 'Đội ngũ chuyên gia GreenDS tại sự kiện IGNITE Graphisoft Vietnam',
    expertImageAltEn: 'GreenDS BIM engineering and consulting team',

    benefitsTitleVi: '5 giá trị doanh nghiệp nhận được khi đồng hành cùng GreenDS',
    benefitsTitleEn: '5 tangible outcomes for your organization',
    benefitsSubVi: 'Tối ưu nguồn lực kỹ thuật, chuẩn hóa dữ liệu và rút ngắn thời gian hoàn vốn công nghệ.',
    benefitsSubEn: 'Maximize technical productivity, standardize project data, and accelerate ROI.',
    benefits: [
      {
        icon: TrendingUp,
        titleVi: 'Tăng tốc triển khai',
        titleEn: 'Faster Delivery',
        descVi: 'Rút ngắn thời gian dựng hình và xuất hồ sơ thi công nhờ quy trình đồng bộ.',
        descEn: 'Cut modeling and documentation time through standardized workflows.',
      },
      {
        icon: ShieldCheck,
        titleVi: 'Giảm sai sót bản vẽ',
        titleEn: 'Fewer Drawing Errors',
        descVi: 'Kiểm soát xung đột sớm trên mô hình 3D, hạn chế phát sinh chỉnh sửa công trường.',
        descEn: 'Detect clashes early in 3D to prevent costly on-site rework.',
      },
      {
        icon: Layers,
        titleVi: 'Chuẩn hóa dữ liệu',
        titleEn: 'Standardized Data',
        descVi: 'Sở hữu bộ Template, thư viện và quy ước đặt tên thống nhất toàn công ty.',
        descEn: 'Establish unified templates, libraries, and naming conventions firm-wide.',
      },
      {
        icon: Users,
        titleVi: 'Nâng tầm đội ngũ',
        titleEn: 'Upskilled Teams',
        descVi: 'Nhân sự tự tin làm chủ công cụ bản quyền và phối hợp liên bộ môn mượt mà.',
        descEn: 'Empower staff to master licensed tools and collaborate seamlessly.',
      },
      {
        icon: Headphones,
        titleVi: 'Hỗ trợ dài hạn',
        titleEn: 'Long-Term Support',
        descVi: 'Đồng hành giải đáp kỹ thuật kịp thời khi doanh nghiệp mở rộng quy mô dự án.',
        descEn: 'Dependable technical backing as your project portfolio scales.',
      },
    ],

    quoteBeforeVi: '“Chuyển đổi BIM bền vững không bắt đầu từ việc mua thêm công cụ, mà từ việc ',
    quoteHighlightVi: 'chuẩn hóa quy trình và trao quyền làm chủ công nghệ cho đúng con người',
    quoteAfterVi: ' — đó là cam kết xuyên suốt trong mọi dịch vụ của GreenDS.”',
    quoteBeforeEn: '“Sustainable BIM adoption does not start with buying more tools — it starts with ',
    quoteHighlightEn: 'standardizing workflows and empowering the right people',
    quoteAfterEn: ' to deliver better projects every day.”',
    quoteAuthorVi: 'Đội ngũ Chuyên gia BIM GreenDS',
    quoteAuthorEn: 'GreenDS BIM Advisory Team',
    quoteRoleVi: 'Graphisoft Official Partner tại Việt Nam · Từ năm 2015',
    quoteRoleEn: 'Graphisoft Official Partner in Vietnam · Since 2015',
    quoteAvatar: '/images/team/greends-team-workshop-2026.jpg',

    bottomLine1Vi: 'Chuẩn hóa hôm nay.',
    bottomLine2Vi: 'Bứt phá dự án ngày mai.',
    bottomLine1En: 'Standardize today.',
    bottomLine2En: 'Accelerate tomorrow’s projects.',
    bottomDescVi: 'Nhận tư vấn chi tiết và báo giá gói dịch vụ thiết kế riêng cho quy mô doanh nghiệp của bạn.',
    bottomDescEn: 'Request a tailored proposal and quote aligned with your team size and project goals.',
    bottomBtnVi: 'Yêu cầu báo giá',
    bottomBtnEn: 'Request a Quote',
  },

  'tu-van-trien-khai': {
    slug: 'tu-van-trien-khai',
    leadType: 'quote',
    breadcrumbVi: 'Tư vấn & Triển khai BIM',
    breadcrumbEn: 'BIM Consulting & Deployment',
    heroLightVi: 'Tư vấn & Triển khai',
    heroBoldVi: 'Quy trình OpenBIM chuẩn ISO 19650',
    heroLightEn: 'Enterprise Consulting &',
    heroBoldEn: 'ISO 19650 OpenBIM Deployment',
    heroDescVi:
      'Xây dựng lộ trình BIM thực tế cho doanh nghiệp Kiến trúc, Kết cấu và Chủ đầu tư — từ thiết lập BEP, Template nội bộ, BIMcloud Teamwork đến đồng hành dự án thí điểm 1-1.',
    heroDescEn:
      'Pragmatic BIM adoption for architecture, engineering, and developer teams — from BEP and firm templates to BIMcloud Teamwork and 1-on-1 pilot project mentoring.',
    heroCtaPrimaryVi: 'Nhận tư vấn lộ trình',
    heroCtaPrimaryEn: 'Request Roadmap Consultation',
    heroCtaSecondaryVi: 'Xem chương trình',
    heroCtaSecondaryEn: 'View Scope',
    heroImage: '/images/wp/services/consult-bimcloud.jpg',
    heroImageAltVi: 'Triển khai môi trường cộng tác BIMcloud và OpenBIM',
    heroImageAltEn: 'BIMcloud and OpenBIM enterprise deployment',
    heroCaptionVi: 'OpenBIM · BIMcloud · ISO 19650',
    heroCaptionEn: 'OpenBIM · BIMcloud · ISO 19650',

    coreEyebrowVi: 'GIÁ TRỊ CỐT LÕI',
    coreEyebrowEn: 'CORE VALUE',
    coreTitleVi: 'Chuẩn hóa quy trình vận hành BIM mà không gián đoạn tiến độ dự án',
    coreTitleEn: 'Standardize BIM operations without disrupting live project deadlines',
    coreImage: '/images/wp/services/consult-ecosystem.jpg',
    coreImageAltVi: 'Kiến trúc hệ sinh thái phần mềm và quy trình OpenBIM',
    coreImageAltEn: 'OpenBIM software ecosystem architecture',
    coreP1Vi:
      'Nhiều doanh nghiệp đầu tư phần mềm BIM nhưng vẫn gặp tình trạng mỗi người làm một kiểu, file nặng khó phối hợp và không khai thác được dữ liệu bóc tách khối lượng.',
    coreP1En:
      'Many firms invest in BIM software yet still struggle with inconsistent modeling habits, heavy coordination files, and underutilized quantity data.',
    coreP2Vi:
      'GreenDS khảo sát tận gốc quy trình hiện tại, thiết kế bộ tiêu chuẩn BEP và Template riêng cho công ty, sau đó đồng hành cùng đội ngũ ngay trên dự án thật (Pilot 1-1) để chuyển giao trọn vẹn.',
    coreP2En:
      'GreenDS audits your existing workflow, crafts a custom BEP and firm template, and mentors your engineers directly on a live pilot project until full internal autonomy is achieved.',
    coreMetricsVi: [
      { value: 'ISO 19650', label: 'Khung quản lý thông tin chuẩn' },
      { value: 'Pilot 1-1', label: 'Kèm sát ngay trên dự án thật' },
      { value: '100%', label: 'Bàn giao Template & SOP nội bộ' },
    ],
    coreMetricsEn: [
      { value: 'ISO 19650', label: 'Information management standard' },
      { value: '1-on-1 Pilot', label: 'Mentored on a live project' },
      { value: '100%', label: 'Full template & SOP handover' },
    ],

    formatEyebrowVi: 'LỘ TRÌNH TRIỂN KHAI',
    formatEyebrowEn: 'DELIVERY MODELS',
    formatTitleVi: '3 giai đoạn chuyển giao linh hoạt theo mức độ sẵn sàng',
    formatTitleEn: '3 flexible engagement stages matched to your BIM maturity',
    formats: [
      {
        icon: Target,
        titleVi: 'Khảo sát & Thiết kế BEP Doanh nghiệp',
        titleEn: 'Audit & Enterprise BEP Design',
        descVi:
          'Đánh giá hạ tầng, nhân lực và xây dựng Kế hoạch thực hiện BIM (BEP), quy ước đặt tên và cấu trúc thư mục CDE.',
        descEn:
          'Assess IT readiness and staff skills, then author your BIM Execution Plan (BEP), naming rules, and CDE structure.',
      },
      {
        icon: Workflow,
        titleVi: 'Chuẩn hóa Template & BIMcloud Teamwork',
        titleEn: 'Template & BIMcloud Setup',
        descVi:
          'Xây dựng file mẫu công ty (Layer, Classification, Layout Book) và triển khai máy chủ cộng tác đa bộ môn an toàn.',
        descEn:
          'Build firm templates (layers, classifications, layout books) and deploy secure multi-user Teamwork servers.',
      },
      {
        icon: Building2,
        titleVi: 'Đồng hành Dự án Thí điểm (Pilot 1-1)',
        titleEn: 'Live Pilot Project Mentoring',
        descVi:
          'Chuyên gia GreenDS tham gia rà soát mô hình định kỳ, xử lý vướng mắc IFC/BCF và nghiệm thu chất lượng bàn giao.',
        descEn:
          'Regular model audits, IFC/BCF coordination troubleshooting, and handover quality checks alongside your team.',
      },
    ],

    topicsTitleVi: 'Các hạng mục tư vấn & giải pháp trọng tâm',
    topicsTitleEn: 'Core Consulting Deliverables & Tracks',
    topicsSubVi: 'Tập trung đúng vào các điểm nghẽn thực tế trong phối hợp liên bộ môn và quản lý dữ liệu.',
    topicsSubEn: 'Targeted directly at real coordination bottlenecks and data governance challenges.',
    topics: [
      {
        titleVi: 'Thiết lập chuẩn OpenBIM (IFC / BCF)',
        titleEn: 'OpenBIM (IFC / BCF) Interoperability',
        descVi: 'Chuẩn hóa bộ Translator trao đổi dữ liệu giữa Archicad, Revit, Tekla và các phần mềm kết cấu/MEP.',
        descEn: 'Configure reliable IFC translators between Archicad, Revit, Tekla, and structural/MEP platforms.',
      },
      {
        titleVi: 'Triển khai BIMcloud & Phân quyền Dự án',
        titleEn: 'BIMcloud & Role Governance',
        descVi: 'Cài đặt BIMcloud On-premise hoặc Cloud, thiết lập chính sách sao lưu và phân quyền theo vai trò.',
        descEn: 'Deploy on-premise or cloud BIMcloud with backup governance and role-based access control.',
      },
      {
        titleVi: 'Quy trình QA/QC tự động với Solibri',
        titleEn: 'Automated QA/QC with Solibri',
        descVi: 'Thiết lập bộ Rule-set kiểm tra xung đột, kiểm chuẩn thoát hiểm và chất lượng thông tin mô hình trước phát hành.',
        descEn: 'Configure rule-sets for clash detection, code compliance, and model data verification prior to issue.',
      },
      {
        titleVi: 'Môi trường dữ liệu chung Catenda CDE',
        titleEn: 'Catenda Common Data Environment',
        descVi: 'Tập trung phiên bản mô hình, quản lý Issue BCF trực tuyến và luồng phê duyệt hồ sơ minh bạch cho chủ đầu tư.',
        descEn: 'Centralize model revisions, online BCF issue tracking, and transparent client approval workflows.',
      },
      {
        titleVi: 'Bộ Template & Thư viện Chuẩn Công ty',
        titleEn: 'Company Template & Object Library',
        descVi: 'Đóng gói hệ thống nét in, ký hiệu Việt Nam, bảng thống kê khối lượng tự động tái sử dụng cho mọi dự án.',
        descEn: 'Package local plotting standards, annotations, and automated quantity schedules for every future project.',
      },
      {
        titleVi: 'Tích hợp Diễn họa & Hạ tầng Địa kỹ thuật',
        titleEn: 'Visualization & Geotechnical Alignment',
        descVi: 'Kết nối mượt mà dữ liệu thiết kế sang Enscape, D5 Render, ZWCAD và GEO5 giảm thao tác nhập lại.',
        descEn: 'Connect design models seamlessly into Enscape, D5 Render, ZWCAD, and GEO5 without manual rework.',
      },
    ],

    midCtaTitleVi: 'Cần chuyên gia đánh giá hiện trạng BIM của công ty?',
    midCtaTitleEn: 'Need an expert audit of your current BIM workflow?',
    midCtaDescVi: 'Đặt lịch trao đổi trực tiếp 30 phút cùng chuyên gia tư vấn triển khai của GreenDS.',
    midCtaDescEn: 'Book a focused 30-minute discovery session with a GreenDS BIM implementation lead.',
    midCtaBtnVi: 'Trao đổi với chuyên gia',
    midCtaBtnEn: 'Talk to a Specialist',

    expertEyebrowVi: 'CHUYÊN GIA TRIỂN KHAI OPENBIM',
    expertEyebrowEn: 'OPENBIM IMPLEMENTATION LEADS',
    expertTitleVi: 'Đồng hành cùng chuyên gia triển khai dự án thực tế',
    expertTitleEn: 'Partner with specialists who have deployed BIM across Vietnam',
    expertBulletsVi: [
      'Kinh nghiệm tư vấn trực tiếp cho các công ty thiết kế kiến trúc, tư vấn kết cấu và tập đoàn phát triển bất động sản.',
      'Nắm vững chuẩn quốc tế ISO 19650 kết hợp am hiểu quy định hồ sơ thiết kế cơ sở & thi công tại Việt Nam.',
      'Quy trình bàn giao rõ ràng: tài liệu hướng dẫn, file Template mẫu và nghiệm thu theo từng mốc tiến độ.',
      'Cam kết đồng hành hỗ trợ kỹ thuật sau giai đoạn Pilot để quy trình vận hành ổn định lâu dài.',
    ],
    expertBulletsEn: [
      'Proven advisory track record with architecture studios, engineering consultancies, and property developers.',
      'Mastery of ISO 19650 combined with deep knowledge of Vietnam construction submission standards.',
      'Clear milestone deliverables: SOP playbooks, firm templates, and measurable sign-off checkpoints.',
      'Post-pilot technical accompaniment so new workflows stick across your entire organization.',
    ],
    expertClosingVi: 'Mục tiêu cuối cùng là đội ngũ của bạn tự chủ hoàn toàn quy trình BIM sau khi kết thúc gói tư vấn.',
    expertClosingEn: 'Our goal is your team’s complete self-sufficiency once the implementation wraps up.',
    expertImage: '/images/team/greends-team-ignite-full.jpg',
    expertImageAltVi: 'Đội ngũ tư vấn triển khai BIM GreenDS',
    expertImageAltEn: 'GreenDS BIM consulting team',

    benefitsTitleVi: '5 giá trị nhận được khi chuẩn hóa quy trình cùng GreenDS',
    benefitsTitleEn: '5 core outcomes of standardizing with GreenDS',
    benefitsSubVi: 'Tạo nền tảng quản trị dữ liệu minh bạch và đồng nhất trên toàn doanh nghiệp.',
    benefitsSubEn: 'Build a transparent, unified digital backbone across every project team.',
    benefits: [
      {
        icon: Workflow,
        titleVi: 'Quy trình thống nhất',
        titleEn: 'Unified Workflow',
        descVi: 'Xóa bỏ tình trạng mỗi nhóm dựng một kiểu, dễ bàn giao nhân sự giữa các dự án.',
        descEn: 'Eliminate ad-hoc modeling habits and simplify staff rotation across projects.',
      },
      {
        icon: ShieldCheck,
        titleVi: 'Kiểm soát rủi ro sớm',
        titleEn: 'Early Risk Control',
        descVi: 'Phát hiện xung đột liên bộ môn ngay giai đoạn thiết kế trước khi ra công trường.',
        descEn: 'Catch cross-discipline clashes in design before construction begins.',
      },
      {
        icon: Cpu,
        titleVi: 'Cộng tác thời gian thực',
        titleEn: 'Real-Time Teamwork',
        descVi: 'Nhiều kiến trúc sư làm chung một mô hình mượt mà không lo xung đột phiên bản.',
        descEn: 'Multiple architects work on one live model without file version conflicts.',
      },
      {
        icon: FileCheck2,
        titleVi: 'Đáp ứng tiêu chuẩn thầu',
        titleEn: 'Tender Readiness',
        descVi: 'Sẵn sàng hồ sơ năng lực và quy trình đáp ứng yêu cầu BIM từ chủ đầu tư lớn.',
        descEn: 'Meet enterprise and public-sector BIM tender requirements with confidence.',
      },
      {
        icon: Headphones,
        titleVi: 'Đồng hành xuyên suốt',
        titleEn: 'Continuous Backing',
        descVi: 'Có đầu mối chuyên gia xử lý nhanh tình huống kỹ thuật phát sinh trên dự án thật.',
        descEn: 'Direct specialist access whenever technical challenges arise on live jobs.',
      },
    ],

    quoteBeforeVi: '“Một bộ tiêu chuẩn BIM hiệu quả là bộ tiêu chuẩn ',
    quoteHighlightVi: 'đủ tinh gọn để kỹ sư áp dụng mỗi ngày và đủ chặt chẽ để quản lý kiểm soát chất lượng',
    quoteAfterVi: ' trên mọi dự án.”',
    quoteBeforeEn: '“An effective BIM standard is ',
    quoteHighlightEn: 'lean enough for daily engineering speed yet rigorous enough to guarantee quality',
    quoteAfterEn: ' across every project.”',
    quoteAuthorVi: 'Khối Tư vấn Triển khai BIM — GreenDS',
    quoteAuthorEn: 'BIM Consulting Division — GreenDS',
    quoteRoleVi: 'Chuyên gia OpenBIM & ISO 19650 tại Việt Nam',
    quoteRoleEn: 'OpenBIM & ISO 19650 Advisory in Vietnam',
    quoteAvatar: '/images/team/greends-team-booth.jpg',

    bottomLine1Vi: 'Chuẩn hóa hôm nay.',
    bottomLine2Vi: 'Bứt phá dự án ngày mai.',
    bottomLine1En: 'Standardize today.',
    bottomLine2En: 'Scale every project tomorrow.',
    bottomDescVi: 'Gửi nhu cầu triển khai để nhận đề xuất lộ trình và báo giá tư vấn phù hợp với doanh nghiệp của bạn.',
    bottomDescEn: 'Share your BIM objectives to receive a tailored deployment proposal and quote.',
    bottomBtnVi: 'Yêu cầu báo giá',
    bottomBtnEn: 'Request a Quote',
  },

  'dao-tao': {
    slug: 'dao-tao',
    leadType: 'training',
    breadcrumbVi: 'Đào tạo Doanh nghiệp & Cá nhân',
    breadcrumbEn: 'Corporate & Individual Training',
    heroLightVi: 'Đào tạo BIM & Phần mềm',
    heroBoldVi: 'Chuẩn Graphisoft Learn thực chiến',
    heroLightEn: 'BIM & AEC Training',
    heroBoldEn: 'Graphisoft Learn Aligned & Hands-On',
    heroDescVi:
      'Chương trình đào tạo bài bản từ cơ bản đến nâng cao cho doanh nghiệp và cá nhân — thực hành trực tiếp trên mô hình dự án thực tế cùng giảng viên được chứng nhận từ hãng.',
    heroDescEn:
      'Structured corporate and individual BIM training from fundamentals to enterprise workflows — 100% hands-on on real project models with vendor-certified instructors.',
    heroCtaPrimaryVi: 'Nhận tư vấn lộ trình',
    heroCtaPrimaryEn: 'Get Training Roadmap',
    heroCtaSecondaryVi: 'Xem chương trình',
    heroCtaSecondaryEn: 'View Courses',
    heroImage: '/images/wp/services/train-vgu-1.jpg',
    heroImageAltVi: 'Lớp đào tạo BIM & Archicad thực tế do GreenDS tổ chức',
    heroImageAltEn: 'GreenDS hands-on BIM & Archicad training session',
    heroCaptionVi: 'Graphisoft Learn Partner · Chứng nhận chính thức',
    heroCaptionEn: 'Graphisoft Learn Partner · Official Certification',

    coreEyebrowVi: 'GIÁ TRỊ CỐT LÕI',
    coreEyebrowEn: 'CORE VALUE',
    coreTitleVi: 'Học đúng quy trình chuẩn hãng, áp dụng ngay vào dự án công ty',
    coreTitleEn: 'Learn vendor-standard workflows you can apply immediately on live jobs',
    coreImage: '/images/wp/services/train-vgu-3.jpg',
    coreImageAltVi: 'Học viên thực hành trực tiếp mô hình BIM cùng chuyên gia GreenDS',
    coreImageAltEn: 'Trainees practicing live BIM workflows with GreenDS instructors',
    coreP1Vi:
      'Thay vì học rời rạc từng lệnh dễ quên, chương trình của GreenDS bám sát vòng đời một dự án thực tế: từ dựng mô hình chuẩn dữ liệu, triển khai hồ sơ thi công đến bóc tách khối lượng và phối hợp Teamwork.',
    coreP1En:
      'Instead of isolated commands, GreenDS curricula follow an actual project lifecycle: structured 3D modeling, automated construction drawings, quantity schedules, and Teamwork collaboration.',
    coreP2Vi:
      'Doanh nghiệp có thể đặt lịch đào tạo In-house may đo theo đúng loại hình công trình (cao tầng, biệt thự, công nghiệp) để cả đội ngũ bắt nhịp nhanh nhất.',
    coreP2En:
      'Firms can commission customized In-house training aligned with their exact building typology so the entire design team ramps up together.',
    coreMetricsVi: [
      { value: '10+ năm', label: 'Đào tạo BIM/CAD tại Việt Nam' },
      { value: '100%', label: 'Thực hành trên mô hình dự án thật' },
      { value: 'Chứng chỉ', label: 'Hoàn thành chính thức từ GreenDS' },
    ],
    coreMetricsEn: [
      { value: '10+ yrs', label: 'AEC training track record' },
      { value: '100%', label: 'Hands-on live model practice' },
      { value: 'Certified', label: 'Official completion certificate' },
    ],

    formatEyebrowVi: 'HÌNH THỨC ĐÀO TẠO',
    formatEyebrowEn: 'TRAINING FORMATS',
    formatTitleVi: '3 hình thức đào tạo linh hoạt cho doanh nghiệp & cá nhân',
    formatTitleEn: '3 flexible learning formats for enterprises and professionals',
    formats: [
      {
        icon: Building2,
        titleVi: 'Đào tạo In-house theo quy trình doanh nghiệp',
        titleEn: 'Corporate In-House Training',
        descVi:
          'Thiết kế giáo trình riêng theo chuẩn bản vẽ và loại hình dự án của công ty, giảng dạy trực tiếp tại văn phòng khách hàng.',
        descEn:
          'Tailored syllabus built around your company’s drawing standards and live project types, delivered on-site.',
      },
      {
        icon: Laptop,
        titleVi: 'Lớp học định kỳ / Trực tuyến',
        titleEn: 'Scheduled Public & Live Online',
        descVi:
          'Lịch học linh hoạt cho kiến trúc sư và kỹ sư cá nhân, tương tác trực tiếp với giảng viên và hỗ trợ sửa bài chi tiết.',
        descEn:
          'Flexible cohorts for individual architects and engineers with live instructor feedback and assignment reviews.',
      },
      {
        icon: Users,
        titleVi: 'Workshop chuyên sâu theo dự án thực tế',
        titleEn: 'Project-Focused Workshops',
        descVi:
          'Các buổi chuyên đề ngắn hạn giải quyết bài toán cụ thể: OpenBIM, bóc tách khối lượng, diễn họa hay tối ưu hồ sơ.',
        descEn:
          'Targeted intensive sessions addressing specific deliverables: OpenBIM, QTO, visualization, or documentation.',
      },
    ],

    topicsTitleVi: 'Các chuyên đề & khóa học trọng tâm',
    topicsTitleEn: 'Core Training Tracks & Courses',
    topicsSubVi: 'Lộ trình rõ ràng theo từng phần mềm và cấp độ từ cơ bản đến quản lý BIM.',
    topicsSubEn: 'Clear progression by software platform and role — from essentials to BIM management.',
    topics: [
      {
        titleVi: 'Archicad Cơ bản & Nâng cao (OpenBIM)',
        titleEn: 'Archicad Essentials & Advanced (OpenBIM)',
        descVi: 'Dựng hình thông minh, quản lý Layer/Classification, Layout Book chuẩn hồ sơ thi công và xuất khối lượng tự động.',
        descEn: 'Smart BIM modeling, Layer/Classification management, production Layout Books, and automated schedules.',
      },
      {
        titleVi: 'Enscape & D5 Render Diễn họa Thời gian thực',
        titleEn: 'Enscape & D5 Render Visualization',
        descVi: 'Thiết lập ánh sáng, vật liệu PBR, đồng bộ trực tiếp mô hình Archicad/SketchUp và xuất phim trình diễn nhanh.',
        descEn: 'PBR materials, lighting setups, live BIM sync, and rapid stills, panoramas, and walkthrough animations.',
      },
      {
        titleVi: 'Solibri & Catenda Kiểm soát Chất lượng BIM',
        titleEn: 'Solibri & Catenda BIM QA/QC',
        descVi: 'Kiểm tra xung đột tự động, rà soát thông tin mô hình IFC và quản lý luồng phối hợp Issue BCF trên CDE.',
        descEn: 'Automated clash detection, IFC data auditing, and cloud BCF issue coordination.',
      },
      {
        titleVi: 'ZWCAD Chuẩn DWG cho Đội ngũ Thiết kế',
        titleEn: 'ZWCAD DWG Mastery for Design Teams',
        descVi: 'Làm chủ công cụ 2D/3D tương thích hoàn toàn DWG, quản lý Xref, Dynamic Block và tối ưu tốc độ triển khai.',
        descEn: 'Master full DWG-compatible 2D/3D drafting, Xrefs, smart blocks, and team productivity standards.',
      },
      {
        titleVi: 'GEO5 Phân tích Địa kỹ thuật Chuyên sâu',
        titleEn: 'GEO5 Geotechnical Analysis',
        descVi: 'Thực hành mô phỏng hố đào sâu, ổn định mái dốc, móng cọc và xuất thuyết minh tính toán theo tiêu chuẩn.',
        descEn: 'Hands-on deep excavation, slope stability, pile design, and compliant calculation reports.',
      },
      {
        titleVi: 'BIMcloud Teamwork & Quản lý Dự án BIM',
        titleEn: 'BIMcloud Teamwork & BIM Coordination',
        descVi: 'Kỹ năng làm việc nhóm nhiều người cùng lúc, phân quyền quản trị dự án và tổ chức quy trình chuẩn ISO 19650.',
        descEn: 'Multi-user Teamwork best practices, project role management, and ISO 19650 collaboration.',
      },
    ],

    midCtaTitleVi: 'Cần xây dựng chương trình đào tạo riêng cho phòng thiết kế?',
    midCtaTitleEn: 'Want a custom training syllabus for your design studio?',
    midCtaDescVi: 'Gửi quy mô đội ngũ và mục tiêu dự án để GreenDS đề xuất khung giờ và đề cương phù hợp.',
    midCtaDescEn: 'Share your team size and project goals to receive a tailored agenda and schedule.',
    midCtaBtnVi: 'Trao đổi với chuyên gia',
    midCtaBtnEn: 'Talk to a Specialist',

    expertEyebrowVi: 'ĐỘI NGŨ GIẢNG VIÊN THỰC CHIẾN',
    expertEyebrowEn: 'CERTIFIED INSTRUCTORS',
    expertTitleVi: 'Học trực tiếp từ chuyên gia triển khai dự án thực tế',
    expertTitleEn: 'Learn directly from practicing BIM specialists',
    expertBulletsVi: [
      'Giảng viên được đào tạo và chứng nhận bởi Graphisoft — giàu kinh nghiệm triển khai dự án kiến trúc & xây dựng.',
      'Giáo trình cập nhật liên tục theo phiên bản phần mềm mới nhất và xu hướng công nghệ AI trong thiết kế.',
      'Tài liệu thực hành, bộ file mẫu và video/ghi chú tổng hợp giúp học viên dễ ôn tập sau khóa học.',
      'Kênh giải đáp thắc mắc kỹ thuật liên tục hỗ trợ học viên khi áp dụng vào công việc thực tế.',
    ],
    expertBulletsEn: [
      'Graphisoft-trained instructors with real-world architectural and construction delivery experience.',
      'Up-to-date curricula aligned with the latest software releases and AI design workflows.',
      'Structured exercise datasets, templates, and reference guides for confident post-course review.',
      'Dedicated technical Q&A support as participants apply new skills to live office projects.',
    ],
    expertClosingVi: '100% học viên hoàn thành đều có sản phẩm mô hình & hồ sơ thực tế để ứng dụng ngay.',
    expertClosingEn: 'Every graduate finishes with a real project model and documentation set ready for production.',
    expertImage: '/images/team/greends-team-workshop-2026.jpg',
    expertImageAltVi: 'Đội ngũ giảng viên & chuyên gia GreenDS tại Workshop Archicad 2026',
    expertImageAltEn: 'GreenDS instructors at Archicad Workshop 2026',

    benefitsTitleVi: '5 giá trị nhận được sau chương trình đào tạo tại GreenDS',
    benefitsTitleEn: '5 key outcomes from GreenDS training programs',
    benefitsSubVi: 'Rút ngắn đường cong học tập và chuẩn hóa năng lực toàn bộ nhân sự kỹ thuật.',
    benefitsSubEn: 'Shorten the learning curve and elevate technical capability across your whole team.',
    benefits: [
      {
        icon: Award,
        titleVi: 'Giáo trình chuẩn hãng',
        titleEn: 'Official Curriculum',
        descVi: 'Bám sát khung năng lực Graphisoft Learn và quy trình chuẩn quốc tế.',
        descEn: 'Structured on Graphisoft Learn competencies and global standards.',
      },
      {
        icon: Laptop,
        titleVi: '100% thực hành thật',
        titleEn: '100% Hands-On',
        descVi: 'Thực hành từng bước trên công trình thực tế thay vì học lý thuyết rời rạc.',
        descEn: 'Step-by-step exercises on real projects rather than abstract theory.',
      },
      {
        icon: TrendingUp,
        titleVi: 'Tăng năng suất ngay',
        titleEn: 'Immediate ROI',
        descVi: 'Đội ngũ áp dụng trực tiếp vào dự án đang chạy chỉ sau vài tuần đào tạo.',
        descEn: 'Teams apply workflows to active projects within weeks of training.',
      },
      {
        icon: Layers,
        titleVi: 'Bộ Template mẫu',
        titleEn: 'Ready Templates',
        descVi: 'Nhận trọn bộ file mẫu, cấu hình nét in và bảng thống kê thực tiễn.',
        descEn: 'Take away practical templates, plot styles, and quantity schedules.',
      },
      {
        icon: Headphones,
        titleVi: 'Đồng hành sau khóa',
        titleEn: 'Post-Course Support',
        descVi: 'Tiếp tục được chuyên gia GreenDS giải đáp khi gặp bài toán thực tế.',
        descEn: 'Continued access to GreenDS specialists as real project questions arise.',
      },
    ],

    quoteBeforeVi: '“Đầu tư hiệu quả nhất trong chuyển đổi số AEC là ',
    quoteHighlightVi: 'đào tạo đội ngũ làm chủ đúng quy trình ngay từ đầu',
    quoteAfterVi: ' — tiết kiệm hàng trăm giờ chỉnh sửa cho mỗi dự án về sau.”',
    quoteBeforeEn: '“The highest-return investment in AEC digital transformation is ',
    quoteHighlightEn: 'training your team on the right workflow from day one',
    quoteAfterEn: ' — saving hundreds of rework hours on every future project.”',
    quoteAuthorVi: 'Bộ phận Đào tạo — GreenDS',
    quoteAuthorEn: 'Training Academy — GreenDS',
    quoteRoleVi: 'Graphisoft Learn Partner tại Việt Nam',
    quoteRoleEn: 'Graphisoft Learn Partner in Vietnam',
    quoteAvatar: '/images/wp/services/train-vgu-4.jpg',

    bottomLine1Vi: 'Chuẩn hóa hôm nay.',
    bottomLine2Vi: 'Bứt phá dự án ngày mai.',
    bottomLine1En: 'Upskill today.',
    bottomLine2En: 'Deliver faster tomorrow.',
    bottomDescVi: 'Đăng ký nhận đề cương khóa học và báo giá đào tạo doanh nghiệp hoặc cá nhân từ GreenDS.',
    bottomDescEn: 'Request our detailed course syllabus and corporate or individual training quote.',
    bottomBtnVi: 'Yêu cầu báo giá',
    bottomBtnEn: 'Request a Quote',
  },

  'gia-cong-ban-ve': {
    slug: 'gia-cong-ban-ve',
    leadType: 'outsourcing',
    breadcrumbVi: 'Gia công Bản vẽ & Hỗ trợ Kỹ thuật',
    breadcrumbEn: 'Shop Drawing & Technical Support',
    heroLightVi: 'Gia công Bản vẽ BIM &',
    heroBoldVi: 'Tối ưu Quy trình Kỹ thuật chuẩn quốc tế',
    heroLightEn: 'BIM Shop Drawing &',
    heroBoldEn: 'International Technical Production',
    heroDescVi:
      'Mở rộng tức thì năng lực sản xuất bản vẽ BIM LOD 300–400 theo tiêu chuẩn Nhật Bản, Châu Âu & Úc — bảo mật NDA tuyệt đối, kiểm duyệt QA/QC 2 lớp và bàn giao đúng tiến độ.',
    heroDescEn:
      'Expand your BIM production capacity with LOD 300–400 models and shop drawings built to Japan, EU & AU standards — under strict NDA, 2-tier QA/QC, and guaranteed deadlines.',
    heroCtaPrimaryVi: 'Nhận tư vấn lộ trình',
    heroCtaPrimaryEn: 'Discuss Your Project',
    heroCtaSecondaryVi: 'Xem chương trình',
    heroCtaSecondaryEn: 'Explore Deliverables',
    heroImage: '/images/wp/services/shop-kineum.jpg',
    heroImageAltVi: 'Mô hình BIM & hồ sơ Shop Drawing tiêu chuẩn quốc tế tại GreenDS',
    heroImageAltEn: 'International BIM modeling and shop drawing production at GreenDS',
    heroCaptionVi: 'LOD 300–400 · Bảo mật NDA · Chuẩn Nhật / Âu / Úc',
    heroCaptionEn: 'LOD 300–400 · Strict NDA · JP / EU / AU Standards',

    coreEyebrowVi: 'GIÁ TRỊ CỐT LÕI',
    coreEyebrowEn: 'CORE VALUE',
    coreTitleVi: 'Giảm tải áp lực tiến độ với đội ngũ triển khai BIM chuyên trách',
    coreTitleEn: 'Relieve deadline pressure with a dedicated BIM production team',
    coreImage: '/images/wp/services/shop-ace-bim.jpg',
    coreImageAltVi: 'Triển khai chi tiết mô hình BIM và bản vẽ thi công Shop Drawing',
    coreImageAltEn: 'Detailed BIM modeling and construction shop drawings',
    coreP1Vi:
      'Khi dự án bước vào giai đoạn cao điểm hồ sơ kỹ thuật hoặc nhận thầu dự án quốc tế, tuyển dụng nhân sự ngắn hạn vừa tốn chi phí vừa tiềm ẩn rủi ro chất lượng bản vẽ.',
    coreP1En:
      'During peak documentation sprints or international tenders, short-term hiring increases overhead while risking inconsistent drawing quality.',
    coreP2Vi:
      'Đội ngũ kỹ sư GreenDS đóng vai trò như phòng triển khai mở rộng của doanh nghiệp: nhận đầu bài từ 2D CAD/PDF hoặc Concept, dựng mô hình Archicad/BIM chuẩn xác, xuất Shop Drawing và tối ưu hỗ trợ kỹ thuật dài hạn.',
    coreP2En:
      'GreenDS acts as your extended production studio: converting 2D CAD, PDFs, or concepts into accurate Archicad/BIM models, full shop drawing packages, and ongoing technical support.',
    coreMetricsVi: [
      { value: 'LOD 300–400', label: 'Độ chi tiết mô hình thi công' },
      { value: '100% NDA', label: 'Cam kết bảo mật dữ liệu dự án' },
      { value: 'QA/QC 2 lớp', label: 'Kiểm chuẩn trước khi bàn giao' },
    ],
    coreMetricsEn: [
      { value: 'LOD 300–400', label: 'Construction-grade model detail' },
      { value: '100% NDA', label: 'Strict project confidentiality' },
      { value: '2-Tier QA/QC', label: 'Verified before every handover' },
    ],

    formatEyebrowVi: 'HÌNH THỨC HỢP TÁC',
    formatEyebrowEn: 'ENGAGEMENT MODELS',
    formatTitleVi: '3 hình thức hợp tác gia công & hỗ trợ kỹ thuật linh hoạt',
    formatTitleEn: '3 flexible production and technical support models',
    formats: [
      {
        icon: FileCheck2,
        titleVi: 'Triển khai trọn gói theo Dự án',
        titleEn: 'Project-Based Production',
        descVi:
          'Báo giá rõ ràng theo phạm vi hồ sơ (2D sang 3D BIM, triển khai Shop Drawing hoặc bóc tách khối lượng) với mốc bàn giao cam kết.',
        descEn:
          'Fixed-scope deliverables (CAD-to-BIM, shop drawings, or QTO) with transparent pricing and committed milestones.',
      },
      {
        icon: Users,
        titleVi: 'Đội ngũ Kỹ sư Chuyên trách (Dedicated Team)',
        titleEn: 'Dedicated BIM Team',
        descVi:
          'Bố trí nhóm kỹ sư GreenDS làm việc liên tục theo tiêu chuẩn và khung giờ của văn phòng bạn trong các đợt cao điểm.',
        descEn:
          'Assigned GreenDS specialists working seamlessly to your firm’s standards and schedule during peak demand.',
      },
      {
        icon: Wrench,
        titleVi: 'Tối ưu Quy trình & Hỗ trợ Kỹ thuật Định kỳ',
        titleEn: 'Workflow & Technical Support',
        descVi:
          'Xử lý sự cố file nặng, chuẩn hóa thư viện GDL/Template và hỗ trợ kỹ thuật ưu tiên cho đội ngũ nội bộ.',
        descEn:
          'Heavy-model troubleshooting, GDL/template optimization, and priority technical assistance for internal staff.',
      },
    ],

    topicsTitleVi: 'Các hạng mục triển khai & bàn giao trọng tâm',
    topicsTitleEn: 'Core Deliverables & Technical Capabilities',
    topicsSubVi: 'Đáp ứng tiêu chuẩn bản vẽ khắt khe cho thị trường Việt Nam, Nhật Bản, Châu Âu và Úc.',
    topicsSubEn: 'Meeting demanding drafting standards across Vietnam, Japan, Europe, and Australia.',
    topics: [
      {
        titleVi: 'Chuyển đổi 2D CAD / PDF sang Mô hình BIM (Archicad)',
        titleEn: '2D CAD / PDF to Archicad BIM',
        descVi: 'Dựng lại mô hình 3D thông minh chuẩn cấu trúc Layer, vật liệu và thuộc tính phục vụ quản lý tài sản.',
        descEn: 'Rebuild smart 3D models with structured layers, materials, and metadata ready for lifecycle use.',
      },
      {
        titleVi: 'Hồ sơ Bản vẽ Thi công (Shop Drawing LOD 350–400)',
        titleEn: 'Construction Shop Drawings (LOD 350–400)',
        descVi: 'Xuất đầy đủ mặt bằng, mặt cắt, chi tiết kiến trúc, cửa, cầu thang và cấu tạo hoàn thiện chuẩn xác.',
        descEn: 'Complete floor plans, sections, architectural details, door/window schedules, and finishing callouts.',
      },
      {
        titleVi: 'Kiểm tra Xung đột & Hoàn công (As-Built BIM)',
        titleEn: 'Clash Coordination & As-Built BIM',
        descVi: 'Rà soát xung đột liên bộ môn bằng Solibri/IFC và cập nhật mô hình hoàn công chính xác theo thực tế thi công.',
        descEn: 'Cross-discipline clash audits with Solibri/IFC and accurate as-built model updates.',
      },
      {
        titleVi: 'Bóc tách Khối lượng (QTO) từ Mô hình BIM',
        titleEn: 'Model-Based Quantity Takeoffs (QTO)',
        descVi: 'Xuất bảng thống kê vật tư, diện tích hoàn thiện và cấu kiện liên kết trực tiếp mô hình giúp dự toán chính xác.',
        descEn: 'Automated material, area, and component schedules directly linked to model geometry.',
      },
      {
        titleVi: 'Tùy biến Thư viện Đối tượng & GDL Archicad',
        titleEn: 'Custom BIM Object & GDL Creation',
        descVi: 'Thiết kế thư viện tham số theo sản phẩm nhà sản xuất hoặc chi tiết đặc thù riêng của văn phòng kiến trúc.',
        descEn: 'Parametric component libraries tailored to manufacturer specs or signature architectural details.',
      },
      {
        titleVi: 'Tối ưu Hiệu năng File & Hỗ trợ Kỹ thuật Ưu tiên',
        titleEn: 'Model Optimization & Priority Support',
        descVi: 'Xử lý dự án quy mô lớn, tối ưu tốc độ mở file trên BIMcloud và hỗ trợ kỹ thuật nhanh cho đội dự án.',
        descEn: 'Large-project performance tuning, BIMcloud health checks, and priority troubleshooting.',
      },
    ],

    midCtaTitleVi: 'Cần báo giá nhanh cho gói hồ sơ bản vẽ sắp tới?',
    midCtaTitleEn: 'Need a fast estimate for an upcoming drawing package?',
    midCtaDescVi: 'Gửi phạm vi sơ bộ hoặc yêu cầu bảo mật NDA — GreenDS phản hồi trong vòng 2 giờ làm việc.',
    midCtaDescEn: 'Share your preliminary scope or NDA — GreenDS responds within 2 business hours.',
    midCtaBtnVi: 'Trao đổi với chuyên gia',
    midCtaBtnEn: 'Talk to a Specialist',

    expertEyebrowVi: 'NĂNG LỰC SẢN XUẤT & QA/QC',
    expertEyebrowEn: 'PRODUCTION & QA/QC TEAM',
    expertTitleVi: 'Đội ngũ kỹ sư BIM giàu kinh nghiệm dự án quốc tế',
    expertTitleEn: 'Experienced BIM engineers proven on international packages',
    expertBulletsVi: [
      'Kinh nghiệm thực chiến với hồ sơ tiêu chuẩn Nhật Bản, Châu Âu, Úc và các dự án thương mại, nhà ở cao tầng.',
      'Quy trình kiểm soát chất lượng 2 lớp (Trưởng nhóm kỹ thuật + BIM Manager) trước khi phát hành mỗi đợt bàn giao.',
      'Ký kết thỏa thuận bảo mật thông tin (NDA) chặt chẽ và quản lý dữ liệu tập trung trên hệ thống an toàn.',
      'Giao tiếp mạch lạc qua báo cáo tiến độ định kỳ, BCF Issue và trao đổi trực tuyến cùng đội ngũ của bạn.',
    ],
    expertBulletsEn: [
      'Proven production experience with Japan, EU, AU standards across residential and commercial projects.',
      'Strict 2-tier quality review (Technical Lead + BIM Manager) before every milestone issue.',
      'Formal NDA protection and secure, access-controlled project data environments.',
      'Transparent milestone reporting via BCF issue tracking and direct sync calls with your leads.',
    ],
    expertClosingVi: 'Đúng chuẩn kỹ thuật — đúng cam kết tiến độ — bảo mật tuyệt đối dữ liệu khách hàng.',
    expertClosingEn: 'Exact technical compliance — on-time delivery — uncompromising client confidentiality.',
    expertImage: '/images/team/greends-team-booth.jpg',
    expertImageAltVi: 'Đội ngũ kỹ sư triển khai và hỗ trợ kỹ thuật GreenDS',
    expertImageAltEn: 'GreenDS BIM production and technical support engineers',

    benefitsTitleVi: '5 giá trị nhận được khi hợp tác gia công cùng GreenDS',
    benefitsTitleEn: '5 advantages of outsourcing production to GreenDS',
    benefitsSubVi: 'Linh hoạt quy mô nhân sự kỹ thuật mà vẫn giữ trọn chuẩn mực chất lượng hồ sơ.',
    benefitsSubEn: 'Scale your drafting capacity flexibly while maintaining strict drawing quality.',
    benefits: [
      {
        icon: ShieldCheck,
        titleVi: 'Bảo mật NDA tuyệt đối',
        titleEn: 'Strict NDA Security',
        descVi: 'Cam kết pháp lý rõ ràng và phân quyền truy cập dữ liệu chặt chẽ.',
        descEn: 'Binding confidentiality agreements with controlled data access.',
      },
      {
        icon: FileCheck2,
        titleVi: 'Chuẩn mực quốc tế',
        titleEn: 'Global Standards',
        descVi: 'Am hiểu quy cách thể hiện bản vẽ Nhật Bản, Châu Âu và Việt Nam.',
        descEn: 'Compliant with Japan, European, Australian, and Vietnam conventions.',
      },
      {
        icon: TrendingUp,
        titleVi: 'Tối ưu chi phí nhân sự',
        titleEn: 'Cost Efficiency',
        descVi: 'Mở rộng năng lực sản xuất ngay khi cần mà không tăng định phí cố định.',
        descEn: 'Expand delivery bandwidth on demand without fixed hiring overhead.',
      },
      {
        icon: Target,
        titleVi: 'Đúng mốc tiến độ',
        titleEn: 'On-Time Milestones',
        descVi: 'Quản trị tiến độ minh bạch theo từng đợt phát hành hồ sơ dự án.',
        descEn: 'Predictable milestone tracking across every drawing submission.',
      },
      {
        icon: Headphones,
        titleVi: 'Phản hồi kỹ thuật nhanh',
        titleEn: 'Fast Coordination',
        descVi: 'Tiếp nhận chỉnh sửa thiết kế linh hoạt và cập nhật đồng bộ trên mô hình.',
        descEn: 'Agile handling of design revisions synced cleanly across all sheets.',
      },
    ],

    quoteBeforeVi: '“Gia công bản vẽ không chỉ là vẽ lại theo đầu bài — mà là ',
    quoteHighlightVi: 'đồng hành kiểm soát chất lượng kỹ thuật như một bộ phận thực thụ',
    quoteAfterVi: ' của doanh nghiệp khách hàng.”',
    quoteBeforeEn: '“BIM production outsourcing is not just drafting — it is ',
    quoteHighlightEn: 'owning technical quality as a true extension of your engineering team',
    quoteAfterEn: ' on every submission.”',
    quoteAuthorVi: 'Khối Gia công Bản vẽ & Hỗ trợ Kỹ thuật — GreenDS',
    quoteAuthorEn: 'Shop Drawing & Technical Support — GreenDS',
    quoteRoleVi: 'Chuẩn LOD 300–400 · Đối tác Graphisoft tại Việt Nam',
    quoteRoleEn: 'LOD 300–400 Delivery · Graphisoft Partner Vietnam',
    quoteAvatar: '/images/team/greends-team-ignite-full.jpg',

    bottomLine1Vi: 'Chuẩn hóa hôm nay.',
    bottomLine2Vi: 'Bứt phá dự án ngày mai.',
    bottomLine1En: 'Streamline production today.',
    bottomLine2En: 'Win bigger projects tomorrow.',
    bottomDescVi: 'Gửi yêu cầu để nhận báo giá gia công bản vẽ hoặc gói hỗ trợ kỹ thuật chuyên biệt từ GreenDS.',
    bottomDescEn: 'Send your scope to receive a tailored shop drawing or technical support proposal.',
    bottomBtnVi: 'Yêu cầu báo giá',
    bottomBtnEn: 'Request a Quote',
  },
};

export default function ServicePage({ lang }) {
  const { slug } = useParams();
  const isVi = lang === 'vi';
  const activeKey = slug && SERVICES_CONTENT[slug] ? slug : 'tong-quan';
  const service = SERVICES_CONTENT[activeKey];

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* 1. HERO SECTION — Dark Emerald Gradient with HeroArcFrame & overflow-x-clip */}
      <section className="relative overflow-x-clip overflow-y-hidden bg-gradient-to-br from-[#0E3B26] to-[#14532D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl"
        />
        {/* Subtle geometric blueprint grid */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="svc-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#svc-hero-grid)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#D1E7DA]/80 mb-6"
          >
            <Link to="/" className="hover:text-white transition">
              {isVi ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            {activeKey === 'tong-quan' ? (
              <span className="text-white font-medium">{isVi ? 'Dịch vụ' : 'Services'}</span>
            ) : (
              <>
                <Link to="/dich-vu" className="hover:text-white transition">
                  {isVi ? 'Dịch vụ' : 'Services'}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className="text-white font-medium">
                  {isVi ? service.breadcrumbVi : service.breadcrumbEn}
                </span>
              </>
            )}
          </nav>

          {/* Compact Service Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {SERVICE_TABS.map((tab) => {
              const isActive = tab.slug === activeKey;
              return (
                <Link
                  key={tab.slug}
                  to={tab.path}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition ${
                    isActive
                      ? 'logo-surface logo-text-dark bg-white text-[#0E3B26] font-semibold shadow-sm'
                      : 'bg-white/10 text-[#D1E7DA] border border-white/15 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {isVi ? tab.labelVi : tab.labelEn}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 cols */}
            <div className="lg:col-span-7">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-[-0.02em] text-white">
                <span className="font-light block sm:inline">
                  {isVi ? service.heroLightVi : service.heroLightEn}{' '}
                </span>
                <span className="font-bold">
                  {isVi ? service.heroBoldVi : service.heroBoldEn}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#D1E7DA] leading-[1.65] max-w-2xl">
                {isVi ? service.heroDescVi : service.heroDescEn}
              </p>

              {/* 2 Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={`/bao-gia?type=${service.leadType}`}
                  className="group logo-surface logo-text-dark inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg transition"
                >
                  <span>{isVi ? service.heroCtaPrimaryVi : service.heroCtaPrimaryEn}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#chuong-trinh"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  {isVi ? service.heroCtaSecondaryVi : service.heroCtaSecondaryEn}
                </a>
              </div>
            </div>

            {/* Right 5 cols — ARKANCE-Inspired Circular HeroArcFrame (No Text Overlay) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end py-4">
              <HeroArcFrame
                src={service.heroImage}
                alt={isVi ? service.heroImageAltVi : service.heroImageAltEn}
                objectPosition="object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION GIÁ TRỊ CỐT LÕI — White Split 50/50 */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <RevealOnScroll>
              <div className="group overflow-hidden rounded-2xl lg:rounded-3xl ring-1 ring-slate-900/5 bg-[#F8FAF9] shadow-xl shadow-emerald-950/5 aspect-[4/3]">
                <img
                  src={service.coreImage}
                  alt={isVi ? service.coreImageAltVi : service.coreImageAltEn}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-3">
                {isVi ? service.coreEyebrowVi : service.coreEyebrowEn}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi ? service.coreTitleVi : service.coreTitleEn}
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                {isVi ? service.coreP1Vi : service.coreP1En}
              </p>
              <p className="mt-3.5 text-[15px] sm:text-base text-[#475569] leading-[1.65]">
                {isVi ? service.coreP2Vi : service.coreP2En}
              </p>

              {/* 3 Highlight Metrics */}
              <div className="mt-7 pt-6 border-t border-[#E2E8F0] grid grid-cols-3 gap-4">
                {(isVi ? service.coreMetricsVi : service.coreMetricsEn).map((metric, idx) => (
                  <div key={idx}>
                    <div className="font-heading font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#15803D]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-[13px] text-[#475569] leading-snug">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. SECTION HÌNH THỨC & LỘ TRÌNH DỊCH VỤ — Soft #F4F7F5 */}
      <section
        id="chuong-trinh"
        className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-2.5">
              {isVi ? service.formatEyebrowVi : service.formatEyebrowEn}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
              {isVi ? service.formatTitleVi : service.formatTitleEn}
            </h2>
          </div>

          {/* Top: 3 Flexible Deployment Cards — Staggered Reveal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.formats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll key={idx} delay={idx * 90} className="h-full">
                  <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between hover:border-[#D1E3D8] hover:shadow-lg hover:shadow-emerald-950/5 transition-all">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#E8F5EC] text-[#15803D] flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#0F172A] leading-snug mb-2.5">
                        {isVi ? item.titleVi : item.titleEn}
                      </h3>
                      <p className="text-sm text-[#475569] leading-[1.65]">
                        {isVi ? item.descVi : item.descEn}
                      </p>
                    </div>
                    {item.to && (
                      <Link
                        to={item.to}
                        className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] transition"
                      >
                        <span>{isVi ? 'Xem chi tiết dịch vụ' : 'Explore service'}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Bottom: Key Solutions & Topics — 2-Column Clean List */}
          <div className="mt-14 pt-12 border-t border-[#E2E8F0]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight">
                  {isVi ? service.topicsTitleVi : service.topicsTitleEn}
                </h3>
                <p className="mt-1.5 text-sm sm:text-[15px] text-[#475569]">
                  {isVi ? service.topicsSubVi : service.topicsSubEn}
                </p>
              </div>
              <Link
                to="/san-pham"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] shrink-0 transition"
              >
                {isVi ? 'Xem 15+ phần mềm bản quyền' : 'View 15+ licensed tools'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {service.topics.map((topic, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <div>
                    <h4 className="font-heading text-[15px] sm:text-base font-bold text-[#0F172A]">
                      {isVi ? topic.titleVi : topic.titleEn}
                    </h4>
                    <p className="mt-1 text-sm text-[#475569] leading-[1.6]">
                      {isVi ? topic.descVi : topic.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BANNER CTA GIỮA TRANG — Mesh Glow Dark Emerald Card */}
      <section className="bg-white pt-14 pb-6 lg:pt-16 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 text-white shadow-xl shadow-emerald-950/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-white leading-tight">
                    {isVi ? service.midCtaTitleVi : service.midCtaTitleEn}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#D1E7DA]">
                    {isVi ? service.midCtaDescVi : service.midCtaDescEn}
                  </p>
                </div>
                <Link
                  to={`/bao-gia?type=${service.leadType}`}
                  className="group logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-md shrink-0 transition"
                >
                  <span>{isVi ? service.midCtaBtnVi : service.midCtaBtnEn}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. SECTION ĐỘI NGŨ CHUYÊN GIA THỰC CHIẾN — White Split 50/50 (Photo Right) */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <RevealOnScroll>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D] mb-3">
                {isVi ? service.expertEyebrowVi : service.expertEyebrowEn}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
                {isVi ? service.expertTitleVi : service.expertTitleEn}
              </h2>

              <ul className="mt-6 space-y-3.5">
                {(isVi ? service.expertBulletsVi : service.expertBulletsEn).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span className="text-[15px] text-[#475569] leading-[1.6]">{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 pl-4 border-l-4 border-[#15803D] text-[15px] sm:text-base font-semibold text-[#0F172A] leading-relaxed">
                {isVi ? service.expertClosingVi : service.expertClosingEn}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <div className="group overflow-hidden rounded-2xl lg:rounded-3xl ring-1 ring-slate-900/5 bg-[#F8FAF9] shadow-xl shadow-emerald-950/5 aspect-[16/10]">
                <img
                  src={service.expertImage}
                  alt={isVi ? service.expertImageAltVi : service.expertImageAltEn}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 6. SECTION 5 GIÁ TRỊ NHẬN ĐƯỢC — Soft #F4F7F5, 5 Columns Open (Staggered Reveal) */}
      <section className="bg-[#F4F7F5] py-16 lg:py-20 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.2] tracking-[-0.02em]">
              {isVi ? service.benefitsTitleVi : service.benefitsTitleEn}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              {isVi ? service.benefitsSubVi : service.benefitsSubEn}
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-9">
            {service.benefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll key={idx} delay={idx * 80}>
                  <div className="flex flex-col items-start">
                    <Icon className="w-10 h-10 text-[#15803D]" strokeWidth={1.5} />
                    <h3 className="mt-4 font-heading text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                      {isVi ? item.titleVi : item.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-[1.6]">
                      {isVi ? item.descVi : item.descEn}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. SECTION TRÍCH DẪN ĐỊNH HƯỚNG — White Centered with Left Accent */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 border-l-4 border-[#15803D] pl-6 sm:pl-8">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#D1E3D8] shadow-sm bg-[#F8FAF9]">
                  <img
                    src={service.quoteAvatar}
                    alt={isVi ? service.quoteAuthorVi : service.quoteAuthorEn}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#E8F5EC] border border-[#D1E3D8] text-[#15803D] flex items-center justify-center">
                  <Quote className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="text-center sm:text-left">
                <blockquote className="font-heading text-xl lg:text-2xl font-light leading-relaxed text-[#0F172A]">
                  {isVi ? service.quoteBeforeVi : service.quoteBeforeEn}
                  <span className="font-bold text-[#15803D]">
                    {isVi ? service.quoteHighlightVi : service.quoteHighlightEn}
                  </span>
                  {isVi ? service.quoteAfterVi : service.quoteAfterEn}
                </blockquote>
                <div className="mt-4">
                  <div className="text-sm font-bold text-[#0F172A]">
                    {isVi ? service.quoteAuthorVi : service.quoteAuthorEn}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {isVi ? service.quoteRoleVi : service.quoteRoleEn}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. SECTION CTA BÁO GIÁ CUỐI TRANG — Mesh Glow Dark Emerald Card above Footer */}
      <section className="bg-white pt-2 pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0E3B26] px-7 py-10 sm:px-12 sm:py-12 text-white shadow-xl shadow-emerald-950/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-[1.2] tracking-[-0.02em]">
                    <span className="block font-light text-[#D1E7DA]">
                      {isVi ? service.bottomLine1Vi : service.bottomLine1En}
                    </span>
                    <span className="block mt-0.5">
                      {isVi ? service.bottomLine2Vi : service.bottomLine2En}
                    </span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#D1E7DA]">
                    {isVi ? service.bottomDescVi : service.bottomDescEn}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to={`/bao-gia?type=${service.leadType}`}
                    className="group logo-surface logo-text-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0E3B26] hover:bg-[#E8F5EC] shadow-lg transition"
                  >
                    <span>{isVi ? service.bottomBtnVi : service.bottomBtnEn}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
