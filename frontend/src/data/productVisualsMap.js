// Curated per-product visuals, file formats, capabilities & workflow tabs
// Ensures every software displays ONLY its own authentic visuals and domain-accurate content.

export const PRODUCT_MEDIA_MAP = {
  archicad: {
    logo: '/images/wp/banners/1.svg',
    backdropImg: '/images/wp/archicad-hero.jpg',
    heroImg: '/images/wp/archicad-hero.jpg',
    gallery: [
      '/images/wp/archicad-hero.jpg',
      '/images/wp/sections/design_5.png',
      '/images/wp/sections/design_6.png',
      '/images/wp/sections/design_8.png',
      '/images/wp/sections/design_9.png',
      '/images/wp/services/shop-kineum.jpg',
    ],
    formats: ['PLN', 'IFC', 'BCF', 'DWG', 'RVT', 'PDF'],
  },
  bimcloud: {
    logo: '/images/wp/banners/2.svg',
    backdropImg: '/images/wp/services/consult-bimcloud.jpg',
    heroImg: '/images/wp/services/consult-bimcloud.jpg',
    gallery: [
      '/images/wp/services/consult-bimcloud.jpg',
      '/images/wp/extra/bimcloud_1.jpg',
      '/images/wp/extra/bimcloud_2.jpg',
      '/images/wp/full/prod_bimcloud/img_1.svg',
      '/images/wp/full/prod_bimcloud/img_2.svg',
      '/images/wp/prod_bimcloud.jpg',
    ],
    formats: ['PLN', 'IFC', 'BCF', 'PDF', 'XLSX'],
  },
  bimx: {
    logo: '/images/wp/banners/3.svg',
    backdropImg: '/images/wp/prod_bimx.jpg',
    heroImg: '/images/wp/full/prod_bimx/img_1.svg',
    gallery: [
      '/images/wp/full/prod_bimx/img_1.svg',
      '/images/wp/extra/bimx_extra1.jpg',
      '/images/wp/extra/bimx_extra2.jpg',
      '/images/wp/full/prod_bimx/img_2.png',
      '/images/wp/full/prod_bimx/img_3.png',
      '/images/wp/full/prod_bimx/img_4.png',
      '/images/wp/full/prod_bimx/img_5.png',
      '/images/wp/prod_bimx.jpg',
      '/images/wp/full/prod_bimx/img_7.png',
    ],
    formats: ['BIMx', 'IFC', 'BCF', 'PDF', 'iOS / Android'],
  },
  zwcad: {
    logo: '/images/wp/prod_zwcad.png',
    backdropImg: '/images/wp/sections/design_5.png',
    heroImg: '/images/wp/sections/design_5.png',
    gallery: [
      '/images/wp/sections/design_5.png',
      '/images/wp/sections/design_6.png',
      '/images/wp/sections/design_8.png',
      '/images/wp/sections/design_2.jpg',
      '/images/wp/sections/design_1.jpg',
      '/images/wp/prod_zwcad.png',
    ],
    formats: ['DWG', 'DXF', 'DWF', 'PDF', 'IFC'],
  },
  catenda: {
    logo: '/images/wp/banners/4.svg',
    backdropImg: '/images/wp/prod_catenda.png',
    heroImg: '/images/wp/revslides/catenda.svg',
    gallery: [
      '/images/wp/revslides/catenda.svg',
      '/images/wp/extra/catenda_1.png',
      '/images/wp/extra/catenda_2.png',
      '/images/wp/news_7008.png',
      '/images/wp/full/prod_catenda/img_1.svg',
      '/images/wp/prod_catenda.png',
    ],
    formats: ['IFC', 'BCF', 'PDF', 'DWG', 'XLSX'],
  },
  solibri: {
    logo: '/images/wp/banners/9.svg',
    backdropImg: '/images/wp/revslides/solibri.png',
    heroImg: '/images/wp/revslides/solibri.png',
    gallery: [
      '/images/wp/revslides/solibri.png',
      '/images/wp/extra/solibri_1.png',
      '/images/wp/extra/solibri_2.png',
      '/images/wp/full/prod_solibri/img_1.png',
      '/images/wp/prod_solibri.png',
    ],
    formats: ['SMC', 'IFC', 'BCF', 'PDF', 'XLSX'],
  },
  bluebeam: {
    logo: '/images/wp/prod_bluebeam.jpg',
    backdropImg: '/images/wp/prod_bluebeam.jpg',
    heroImg: '/images/wp/prod_bluebeam.jpg',
    gallery: [
      '/images/wp/prod_bluebeam.jpg',
      '/images/wp/news_7513.jpg',
      '/images/wp/full/prod_bluebeam/img_1.svg',
    ],
    formats: ['PDF', 'DWG', 'IFC', 'BCF', 'CSV / XLSX'],
  },
  allplan: {
    logo: '/images/wp/prod_allplan.png',
    backdropImg: '/images/wp/full/prod_allplan/img_1.jpg',
    heroImg: '/images/wp/full/prod_allplan/img_1.jpg',
    gallery: [
      '/images/wp/full/prod_allplan/img_1.jpg',
      '/images/wp/news_7621.jpg',
      '/images/wp/prod_allplan.png',
    ],
    formats: ['NDW', 'IFC', 'BCF', 'DWG', 'PDF'],
  },
  enscape: {
    logo: '/images/wp/banners/12.svg',
    backdropImg: '/images/wp/prod_enscape.jpg',
    heroImg: '/images/wp/prod_enscape.jpg',
    gallery: [
      '/images/wp/prod_enscape.jpg',
      '/images/wp/full/prod_enscape/img_1.svg',
      '/images/wp/full/prod_enscape/img_2.svg',
      '/images/wp/extra/chaos_price.png',
    ],
    formats: ['PLN', 'RVT', 'SKP', '3DM', '4K / VR'],
  },
  'v-ray': {
    logo: '/images/wp/banners/13.svg',
    backdropImg: '/images/wp/prod_v-ray.jpg',
    heroImg: '/images/wp/prod_v-ray.jpg',
    gallery: [
      '/images/wp/prod_v-ray.jpg',
      '/images/wp/revslides/chaos.svg',
      '/images/wp/extra/chaos_price.png',
    ],
    formats: ['VRSCENE', '3DS', 'SKP', 'RVT', 'EXR / 4K'],
  },
  corona: {
    logo: '/images/wp/prod_corona.png',
    backdropImg: '/images/wp/prod_corona.png',
    heroImg: '/images/wp/prod_corona.png',
    gallery: [
      '/images/wp/prod_corona.png',
      '/images/wp/revslides/chaos.svg',
      '/images/wp/extra/chaos_price.png',
    ],
    formats: ['MAX', 'C4D', 'CXR', 'EXR', '4K'],
  },
  veras: {
    logo: '/images/wp/revslides/chaos.svg',
    backdropImg: '/images/wp/full/design/d_1.jpg',
    heroImg: '/images/wp/full/design/d_1.jpg',
    gallery: [
      '/images/wp/full/design/d_1.jpg',
      '/images/wp/full/design/d_2.jpg',
      '/images/before_bim.jpg',
      '/images/wp/revslides/chaos.svg',
    ],
    formats: ['RVT', 'SKP', '3DM', 'PNG', '4K AI'],
  },
  'd5-render': {
    logo: null,
    backdropImg: '/images/after_render.jpg',
    heroImg: '/images/after_render.jpg',
    gallery: [
      '/images/after_render.jpg',
      '/images/wp/full/design/d_3.jpg',
      '/images/wp/full/design/d_4.jpg',
      '/images/before_bim.jpg',
    ],
    formats: ['DRS', 'PLN', 'RVT', 'SKP', '4K / MP4'],
  },
  geo5: {
    logo: '/images/wp/banners/10.svg',
    backdropImg: '/images/wp/full/prod_geo5/img_1.jpg',
    heroImg: '/images/wp/revslides/geo5.svg',
    gallery: [
      '/images/wp/revslides/geo5.svg',
      '/images/wp/full/prod_geo5/img_1.jpg',
      '/images/wp/full/prod_geo5/img_2.jpg',
      '/images/wp/full/prod_geo5/img_3.jpg',
      '/images/wp/news_7659.jpg',
      '/images/wp/news_7630.png',
      '/images/wp/news_6742.png',
      '/images/wp/prod_geo5.jpg',
    ],
    formats: ['GEO5', 'DWG', 'DXF', 'AGS', 'IFC'],
  },
  eptar: {
    logo: '/images/wp/banners/7-1.svg',
    backdropImg: '/images/wp/full/prod_eptar/img_2.jpg',
    heroImg: '/images/wp/full/prod_eptar/img_2.jpg',
    gallery: [
      '/images/wp/full/prod_eptar/img_2.jpg',
      '/images/wp/full/prod_eptar/img_3.jpg',
      '/images/wp/extra/eptar_1.jpg',
      '/images/wp/prod_eptar.jpg',
    ],
    formats: ['PLN', 'IFC', 'DWG', 'PDF', 'XLSX'],
  },
};

export function getDomainCapabilities(product, lang) {
  const isVi = lang === 'vi';
  const slug = product.slug;

  if (product.group === 'render-ai') {
    return [
      {
        title: isVi ? 'Kết xuất thời gian thực & VR' : 'Real-Time Rendering & VR',
        desc: isVi
          ? `Đồng bộ trực tiếp mô hình vào ${product.name}, xuất ảnh 4K, video walkthrough và trải nghiệm thực tế ảo.`
          : `Live-link synchronization into ${product.name} for instant 4K stills, walkthroughs, and VR.`,
      },
      {
        title: isVi ? 'Vật liệu & Ánh sáng vật lý' : 'PBR Materials & Lighting',
        desc: isVi
          ? 'Thư viện vật liệu chuẩn vật lý (PBR), hệ thống ánh sáng tự nhiên và công cụ hậu kỳ tích hợp.'
          : 'Physically based materials, realistic daylight simulation, and built-in post-processing.',
      },
    ];
  }

  if (product.group === 'geotech') {
    return [
      {
        title: isVi ? 'Hơn 30 module địa kỹ thuật' : '30+ Geotechnical Modules',
        desc: isVi
          ? 'Phân tích ổn định mái dốc, tường chắn, hố đào sâu, móng cọc, địa tầng 3D và phần tử hữu hạn (FEM).'
          : 'Analyze slope stability, retaining walls, deep excavations, pile foundations, 3D stratigraphy, and FEM.',
      },
      {
        title: isVi ? 'Báo cáo & Tiêu chuẩn quốc tế' : 'Standards & Engineering Reports',
        desc: isVi
          ? 'Hỗ trợ Eurocode, AASHTO, BS, LRFD và xuất thuyết minh tính toán chi tiết sang Word/PDF.'
          : 'Supports Eurocode, AASHTO, BS, LRFD with automatic calculation reports to Word/PDF.',
      },
    ];
  }

  if (slug === 'zwcad') {
    return [
      {
        title: isVi ? 'Tương thích DWG/DXF hoàn toàn' : 'Native DWG/DXF Compatibility',
        desc: isVi
          ? 'Mở, chỉnh sửa và lưu trực tiếp file DWG/DXF từ AutoCAD® với giao diện Ribbon/Classic quen thuộc.'
          : 'Open, edit, and save native DWG/DXF drawings with familiar Ribbon and Classic workspaces.',
      },
      {
        title: isVi ? 'Hỗ trợ LISP, API & Smart Tools' : 'LISP, APIs & Smart Tools',
        desc: isVi
          ? 'Chạy LISP/VBA/.NET/ZRX cùng các lệnh thông minh như Smart Voice, Smart Mouse, Smart Select.'
          : 'Full LISP/VBA/.NET/ZRX support plus Smart Voice, Smart Mouse, and Smart Select.',
      },
    ];
  }

  if (slug === 'bluebeam') {
    return [
      {
        title: isVi ? 'Markup & Bóc tách trên PDF' : 'PDF Markup & Quantity Takeoff',
        desc: isVi
          ? 'Đo diện tích, chiều dài, đếm cấu kiện và tổng hợp khối lượng trực tiếp trên bản vẽ PDF.'
          : 'Measure areas, lengths, counts, and export live quantity summaries directly from PDFs.',
      },
      {
        title: isVi ? 'Studio Review trực tuyến' : 'Bluebeam Studio Collaboration',
        desc: isVi
          ? 'Cho phép nhiều kỹ sư cùng bình luận, đối chiếu phiên bản (Overlay/Compare) theo thời gian thực.'
          : 'Collaborate in real time with multi-user Studio Sessions and automated drawing comparisons.',
      },
    ];
  }

  if (slug === 'solibri') {
    return [
      {
        title: isVi ? 'Kiểm tra xung đột & Quy chuẩn' : 'Clash & Rule-Based Checking',
        desc: isVi
          ? 'Tự động phát hiện va chạm, thiếu thông tin (LOD/LOI) và vi phạm tiêu chuẩn thiết kế trên mô hình IFC.'
          : 'Automated clash detection, BIM data validation, and code compliance checking on IFC models.',
      },
      {
        title: isVi ? 'Thông tin bóc tách & BCF Issues' : 'Information Takeoff & BCF',
        desc: isVi
          ? 'Tổng hợp dữ liệu cấu kiện chính xác và xuất danh sách lỗi chuẩn BCF về Archicad/Revit.'
          : 'Extract reliable quantities and assign BCF issues directly back to authoring teams.',
      },
    ];
  }

  if (['bimcloud', 'catenda', 'bimx'].includes(slug)) {
    return [
      {
        title: isVi ? 'Cộng tác thời gian thực & CDE' : 'Real-Time & CDE Collaboration',
        desc: isVi
          ? `Kết nối đội ngũ kiến trúc sư, kỹ sư và chủ đầu tư làm việc đồng bộ trên nền tảng ${product.name}.`
          : `Connect architects, engineers, and owners seamlessly through ${product.name}.`,
      },
      {
        title: isVi ? 'Phân quyền & Lưu vết OpenBIM' : 'Access Control & OpenBIM',
        desc: isVi
          ? 'Quản lý phân quyền chi tiết theo vai trò, lưu lịch sử phiên bản và trao đổi chuẩn IFC/BCF.'
          : 'Granular role-based permissions, version history, and open IFC/BCF data exchange.',
      },
    ];
  }

  // Archicad, Allplan, EPTAR
  return [
    {
      title: isVi ? 'Mô hình hóa BIM chính xác' : 'Precision BIM Modeling',
      desc: isVi
        ? `Triển khai mô hình 3D thông minh, liên kết chặt chẽ giữa mặt bằng, mặt cắt và chi tiết trong ${product.name}.`
        : `Intelligent 3D modeling with live synchronization across plans, sections, and details in ${product.name}.`,
    },
    {
      title: isVi ? 'Hồ sơ bản vẽ & Bóc tách khối lượng' : 'Documentation & Schedules',
      desc: isVi
        ? 'Xuất bản vẽ thi công 2D/3D, bảng thống kê cấu kiện và dữ liệu OpenBIM (IFC/BCF) tự động.'
        : 'Automated construction documentation, schedules, and OpenBIM (IFC/BCF) deliverables.',
    },
  ];
}

export function getDomainWorkflowTabs(product, lang, benefits) {
  const isVi = lang === 'vi';
  const slug = product.slug;

  if (product.group === 'render-ai') {
    return [
      {
        label: isVi ? '1. Đồng bộ mô hình & Cảnh quan' : '1. Model Sync & Environment',
        items: [
          benefits[0]?.desc || (isVi ? `Kết nối trực tiếp từ Archicad, Revit, SketchUp, Rhino vào ${product.name}` : `Direct live-link from Archicad, Revit, SketchUp, Rhino into ${product.name}`),
          isVi ? 'Thiết lập ánh sáng tự nhiên, bầu trời HDRI và bối cảnh xung quanh' : 'Configure natural daylight, HDRI skies, and surrounding context',
          isVi ? 'Cập nhật thay đổi hình học tức thì theo thời gian thực' : 'Instant geometry updates in real time',
        ],
      },
      {
        label: isVi ? '2. Vật liệu & Thư viện Asset' : '2. Materials & Asset Library',
        items: [
          benefits[1]?.desc || (isVi ? 'Áp vật liệu chuẩn vật lý (PBR) với phản xạ và độ nhám chân thực' : 'Apply physically based (PBR) materials with realistic reflections'),
          isVi ? 'Thư viện cây xanh, nội thất, nhân vật và phương tiện đa dạng' : 'Rich library of vegetation, furniture, people, and vehicles',
          isVi ? 'Hỗ trợ AI tinh chỉnh vật liệu và tạo biến thể phương án nhanh' : 'AI-assisted material refinement and rapid design variations',
        ],
      },
      {
        label: isVi ? '3. Xuất ảnh 4K, Video & VR' : '3. 4K Stills, Video & VR',
        items: [
          benefits[2]?.desc || (isVi ? 'Xuất ảnh phối cảnh 4K/8K sắc nét chỉ trong vài giây đến vài phút' : 'Render crisp 4K/8K stills in seconds to minutes'),
          isVi ? 'Tạo video walkthrough, panorama 360° và file trình diễn thực tế ảo' : 'Generate walkthrough animations, 360° panoramas, and VR presentations',
          isVi ? 'Tối ưu tốc độ trình bày phương án với Chủ đầu tư' : 'Accelerate client design reviews and approvals',
        ],
      },
      {
        label: isVi ? '4. Cấp phép & Hỗ trợ GreenDS' : '4. Licensing & GreenDS Support',
        items: [
          benefits[3]?.desc || (isVi ? 'Bản quyền chính hãng, hóa đơn VAT và chứng nhận từ hãng' : 'Official license, VAT invoice, and vendor certification'),
          isVi ? 'Tư vấn cấu hình GPU/Workstation tối ưu cho đội ngũ diễn họa' : 'GPU/Workstation hardware sizing advisory',
          isVi ? 'Hỗ trợ cài đặt, chuyển giao và cập nhật phiên bản mới' : 'Installation, onboarding, and version updates',
        ],
      },
    ];
  }

  if (product.group === 'geotech') {
    return [
      {
        label: isVi ? '1. Khai báo địa tầng & Số liệu' : '1. Stratigraphy & Soil Data',
        items: [
          benefits[0]?.desc || (isVi ? 'Nhập dữ liệu hố khoan địa chất, SPT/CPT và mô hình hóa địa tầng 3D' : 'Import borehole logs, SPT/CPT tests, and build 3D stratigraphy'),
          isVi ? 'Tạo mặt cắt địa chất tự động phục vụ nhiều bài toán phân tích' : 'Generate geological cross-sections for downstream modules',
          isVi ? 'Nhập/xuất dữ liệu địa kỹ thuật chuẩn AGS, DWG, DXF' : 'Import/export geotechnical data in AGS, DWG, and DXF',
        ],
      },
      {
        label: isVi ? '2. Phân tích ổn định & Kết cấu' : '2. Stability & Structural Analysis',
        items: [
          benefits[1]?.desc || (isVi ? 'Tính toán tường chắn, hố đào sâu, ổn định mái dốc và móng cọc' : 'Analyze retaining walls, deep excavations, slopes, and pile foundations'),
          isVi ? 'Tích hợp phương pháp phần tử hữu hạn (FEM) cho bài toán phức tạp' : 'Integrated Finite Element Method (FEM) for complex soil-structure interaction',
          isVi ? 'Kiểm tra hệ số an toàn theo Eurocode, AASHTO, BS, LRFD' : 'Verify safety factors per Eurocode, AASHTO, BS, and LRFD',
        ],
      },
      {
        label: isVi ? '3. Xuất thuyết minh & BIM' : '3. Reports & BIM Export',
        items: [
          benefits[2]?.desc || (isVi ? 'Xuất báo cáo tính toán đầy đủ công thức, biểu đồ sang Word/PDF' : 'Export full calculation reports with formulas and diagrams to Word/PDF'),
          isVi ? 'Xuất mô hình địa tầng 3D sang IFC để phối hợp trong hệ sinh thái BIM' : 'Export 3D geological models to IFC for BIM coordination',
          isVi ? 'Lưu trữ đồng bộ mặt cắt và kết quả kiểm toán cho hồ sơ thẩm tra' : 'Maintain auditable calculation packages for design review',
        ],
      },
      {
        label: isVi ? '4. Cấp phép & Đào tạo chuyên sâu' : '4. Licensing & Training',
        items: [
          benefits[3]?.desc || (isVi ? 'Chọn mua linh hoạt từng module hoặc trọn bộ gói giải pháp GEO5' : 'Flexible single-module or full-suite licensing'),
          isVi ? 'Bản quyền vĩnh viễn hoặc thuê bao, hỗ trợ khóa cứng/softkey' : 'Perpetual or subscription licensing with hardware/softkey options',
          isVi ? 'Hỗ trợ kỹ thuật và đào tạo thực tế từ đội ngũ GreenDS' : 'Local engineering support and training by GreenDS',
        ],
      },
    ];
  }

  if (slug === 'zwcad') {
    return [
      {
        label: isVi ? '1. Soạn thảo & Thiết kế 2D/3D' : '1. 2D/3D CAD Drafting',
        items: [
          benefits[0]?.desc || (isVi ? 'Giao diện Classic/Ribbon quen thuộc, thao tác lệnh tắt tương tự AutoCAD®' : 'Familiar Classic/Ribbon UI with standard CAD shortcuts'),
          isVi ? 'Hiệu suất mượt mà khi mở bản vẽ mặt bằng, hạ tầng dung lượng lớn' : 'Smooth performance on large architectural and infrastructure DWG files',
          isVi ? 'Đầy đủ công cụ Block động, Xref, Layer, Dim và in ấn hàng loạt' : 'Dynamic Blocks, Xrefs, Layers, Dimensions, and Smart Plot',
        ],
      },
      {
        label: isVi ? '2. Công cụ thông minh & API' : '2. Smart Tools & APIs',
        items: [
          benefits[1]?.desc || (isVi ? 'Hỗ trợ LISP, VBA, .NET, ZRX giúp chuyển đổi plugin nội bộ dễ dàng' : 'Supports LISP, VBA, .NET, ZRX for seamless script & plugin migration'),
          isVi ? 'Smart Voice, Smart Mouse, Smart Select tăng tốc thao tác bản vẽ' : 'Smart Voice, Smart Mouse, and Smart Select speed up drafting',
          isVi ? 'So sánh file (File Compare) phát hiện nhanh thay đổi giữa các phiên bản' : 'File Compare highlights differences between drawing revisions',
        ],
      },
      {
        label: isVi ? '3. Trao đổi DWG, PDF & IFC' : '3. DWG, PDF & IFC Exchange',
        items: [
          benefits[2]?.desc || (isVi ? 'Đọc và lưu chuẩn DWG/DXF gốc không lỗi font hay mất đối tượng' : 'Native DWG/DXF read/write without font or entity loss'),
          isVi ? 'Nhập PDF thành đối tượng CAD chỉnh sửa được và nhúng mô hình IFC' : 'Convert PDF to editable CAD geometry and import IFC models',
          isVi ? 'Xuất hồ sơ PDF đa trang rõ nét phục vụ thi công và trình duyệt' : 'Publish crisp multi-sheet PDF sets for construction',
        ],
      },
      {
        label: isVi ? '4. Bản quyền vĩnh viễn tiết kiệm' : '4. Cost-Effective Licensing',
        items: [
          benefits[3]?.desc || (isVi ? 'Tùy chọn bản quyền Vĩnh viễn (Perpetual) hoặc Network Floating' : 'Perpetual standalone or Network Floating license options'),
          isVi ? 'Tiết kiệm đáng kể chi phí bản quyền dài hạn cho doanh nghiệp' : 'Significant long-term TCO savings for engineering teams',
          isVi ? 'Cài đặt, kích hoạt nhanh và hỗ trợ kỹ thuật chính hãng tại Việt Nam' : 'Fast deployment and official Vietnam support via GreenDS',
        ],
      },
    ];
  }

  if (['bluebeam', 'solibri', 'catenda', 'bimcloud', 'bimx'].includes(slug)) {
    return [
      {
        label: isVi ? '1. Rà soát & Quản lý dữ liệu' : '1. Review & Data Management',
        items: [
          benefits[0]?.desc || (isVi ? `Tập trung toàn bộ hồ sơ và mô hình dự án trên ${product.name}` : `Centralize project models and documents in ${product.name}`),
          isVi ? 'Kiểm soát phiên bản, đối chiếu sai khác và theo dõi lịch sử chỉnh sửa' : 'Version control, revision comparison, and full audit trail',
          isVi ? 'Chuẩn hóa quy trình kiểm tra chất lượng trước khi phát hành' : 'Standardize QA/QC workflows prior to issue',
        ],
      },
      {
        label: isVi ? '2. Phối hợp & Xử lý vấn đề' : '2. Coordination & Issue Tracking',
        items: [
          benefits[1]?.desc || (isVi ? 'Tạo, phân công và theo dõi trạng thái lỗi (BCF / Markup) rõ ràng' : 'Create, assign, and track BCF issues or markups transparently'),
          isVi ? 'Cộng tác đồng thời giữa thiết kế, nhà thầu, tư vấn giám sát và CĐT' : 'Simultaneous collaboration across design, construction, and owner teams',
          isVi ? 'Giảm thiểu sai sót và độ trễ thông tin giữa văn phòng và công trường' : 'Eliminate communication gaps between office and site',
        ],
      },
      {
        label: isVi ? '3. Chuẩn mở OpenBIM & Báo cáo' : '3. OpenBIM & Reporting',
        items: [
          benefits[2]?.desc || (isVi ? 'Hỗ trợ chuẩn quốc tế IFC, BCF, PDF giúp kết nối đa phần mềm' : 'Supports IFC, BCF, and PDF for multi-vendor interoperability'),
          isVi ? 'Xuất báo cáo tổng hợp khối lượng, lỗi va chạm và tiến độ xử lý' : 'Export quantity takeoffs, clash reports, and issue logs',
          isVi ? 'Bảo mật phân quyền truy cập chi tiết theo từng vai trò dự án' : 'Granular role-based access security',
        ],
      },
      {
        label: isVi ? '4. Triển khai & Đào tạo GreenDS' : '4. Deployment & GreenDS Support',
        items: [
          benefits[3]?.desc || (isVi ? 'Cấp phép chính hãng, hóa đơn VAT đầy đủ tại Việt Nam' : 'Genuine licensing with full VAT invoicing in Vietnam'),
          isVi ? 'Tư vấn thiết lập quy trình CDE/QA theo tiêu chuẩn ISO 19650' : 'ISO 19650 workflow consulting and setup',
          isVi ? 'Đào tạo thực hành cho đội ngũ quản lý dự án và kỹ sư BIM' : 'Hands-on training for PM and BIM teams',
        ],
      },
    ];
  }

  // Archicad, Allplan, EPTAR
  return [
    {
      label: isVi ? '1. Mô hình hóa BIM 3D' : '1. 3D BIM Modeling',
      items: [
        benefits[0]?.desc || (isVi ? `Dựng mô hình kiến trúc/kết cấu chi tiết bằng ${product.name}` : `Author detailed architectural/structural BIM models in ${product.name}`),
        isVi ? 'Mọi thay đổi trên mô hình tự động cập nhật mặt bằng, mặt cắt, mặt đứng' : 'Model edits automatically update plans, sections, and elevations',
        isVi ? 'Quản lý thư viện đối tượng thông minh và tham số cấu kiện chuẩn xác' : 'Intelligent parametric object libraries and element metadata',
      ],
    },
    {
      label: isVi ? '2. Phối hợp & OpenBIM' : '2. Coordination & OpenBIM',
      items: [
        benefits[1]?.desc || (isVi ? 'Trao đổi dữ liệu mượt mà qua chuẩn IFC, BCF, DWG, RVT' : 'Seamless exchange via IFC, BCF, DWG, and RVT'),
        isVi ? 'Phối hợp đa bộ môn Kiến trúc - Kết cấu - MEP phát hiện sớm xung đột' : 'Cross-discipline Arch-Struct-MEP coordination for early clash resolution',
        isVi ? 'Kết nối trực tiếp với hệ sinh thái render thời gian thực & CDE' : 'Direct integration with real-time rendering and CDE platforms',
      ],
    },
    {
      label: isVi ? '3. Hồ sơ bản vẽ & Khối lượng' : '3. Documentation & Schedules',
      items: [
        benefits[2]?.desc || (isVi ? 'Xuất bộ bản vẽ kỹ thuật, chi tiết thi công và thống kê khối lượng tự động' : 'Automated construction drawings, details, and material schedules'),
        isVi ? 'Kiểm soát chuẩn bản vẽ, ghi chú, ký hiệu đồng bộ toàn dự án' : 'Consistent drawing standards, annotations, and sheet sets',
        isVi ? 'Xuất bản PDF, DWG, BIMx hoặc bảng tính Excel phục vụ đấu thầu/thi công' : 'Publish PDF, DWG, BIMx, or Excel for tendering and site execution',
      ],
    },
    {
      label: isVi ? '4. Cấp phép & Hỗ trợ GreenDS' : '4. Licensing & GreenDS Support',
      items: [
        benefits[3]?.desc || (isVi ? 'Bản quyền chính hãng từ hãng, hóa đơn VAT và chứng nhận đầy đủ' : 'Official vendor license with VAT invoice and certificate'),
        isVi ? 'Hỗ trợ cài đặt trên Windows / macOS và chuyển giao quy trình chuẩn' : 'Windows / macOS setup and standard BIM workflow onboarding',
        isVi ? 'Đồng hành kỹ thuật và đào tạo thực chiến cùng chuyên gia GreenDS' : 'Dedicated technical support and training by GreenDS experts',
      ],
    },
  ];
}
