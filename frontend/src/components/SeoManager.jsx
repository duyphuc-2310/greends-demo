import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { UI_TEXT, COMPANY_INFO } from '../data/translations';

const STATIC_META = {
  '/': {
    titleVi: 'GreenDS — Giải pháp BIM & Phần mềm Bản quyền AEC',
    titleEn: 'GreenDS — Official BIM & Licensed AEC Software Solutions',
    descVi:
      'Công ty Giải pháp Rồng Xanh (GreenDS) — Đối tác Chính thức cao nhất của Graphisoft tại Việt Nam. Phân phối 15+ phần mềm bản quyền AEC, đào tạo BIM & gia công bản vẽ.',
    descEn:
      'Green Dragon Solution (GreenDS) — Highest-tier Graphisoft Official Partner in Vietnam. 15+ licensed AEC software tools, BIM training & international shop drawings.',
  },
  '/san-pham': {
    titleVi: 'Danh mục 15+ Phần mềm Bản quyền AEC | GreenDS',
    titleEn: '15+ Authorized AEC Software Catalog | GreenDS',
    descVi:
      'Khám phá 15+ phần mềm bản quyền chính hãng: Archicad, BIMcloud, BIMx, Enscape, V-Ray, Corona, ZWCAD, Solibri, Catenda, Allplan, Bluebeam, GEO5, D5 Render.',
    descEn:
      'Explore 15+ genuine AEC software solutions: Archicad, BIMcloud, BIMx, Enscape, V-Ray, Corona, ZWCAD, Solibri, Catenda, Allplan, Bluebeam, GEO5 & D5 Render.',
  },
  '/dich-vu': {
    titleVi: 'Dịch vụ Tư vấn BIM, Đào tạo & Gia công Bản vẽ | GreenDS',
    titleEn: 'Enterprise BIM Consulting, Training & Shop Drawing | GreenDS',
    descVi:
      'Hệ sinh thái dịch vụ BIM toàn diện tại GreenDS: Tư vấn triển khai OpenBIM ISO 19650, đào tạo chuẩn Graphisoft Learn và gia công bản vẽ LOD 300–400.',
    descEn:
      'Comprehensive BIM services at GreenDS: ISO 19650 OpenBIM consulting, Graphisoft Learn corporate training, and LOD 300–400 shop drawing production.',
  },
  '/dich-vu/tu-van-trien-khai': {
    titleVi: 'Tư vấn Triển khai OpenBIM Doanh nghiệp | GreenDS',
    titleEn: 'Enterprise OpenBIM Consulting & Deployment | GreenDS',
    descVi:
      'Xây dựng BEP chuẩn ISO 19650, chuẩn hóa Template, triển khai BIMcloud Teamwork và đồng hành dự án thí điểm Pilot 1-1 cùng chuyên gia GreenDS.',
    descEn:
      'ISO 19650 BEP design, firm templates, BIMcloud Teamwork setup, and 1-on-1 pilot project mentoring with GreenDS specialists.',
  },
  '/dich-vu/dao-tao': {
    titleVi: 'Đào tạo BIM & Archicad Chuẩn Graphisoft | GreenDS',
    titleEn: 'Certified BIM & Archicad Training | GreenDS',
    descVi:
      'Chương trình đào tạo Archicad & BIM từ cơ bản đến nâng cao theo giáo trình Graphisoft Learn — đào tạo In-house doanh nghiệp và lớp thực chiến dự án thật.',
    descEn:
      'Structured Archicad & BIM courses aligned with Graphisoft Learn — corporate in-house training and hands-on real project workshops.',
  },
  '/dich-vu/gia-cong-ban-ve': {
    titleVi: 'Gia công Bản vẽ BIM Tiêu chuẩn Nhật & Âu | GreenDS',
    titleEn: 'Japan & EU Standard BIM Shop Drawing Services | GreenDS',
    descVi:
      'Triển khai mô hình BIM LOD 300–400 và bản vẽ Shop Drawing chuẩn Nhật Bản, Châu Âu & Úc — bảo mật NDA tuyệt đối và kiểm duyệt QA/QC 2 lớp.',
    descEn:
      'LOD 300–400 BIM modeling and shop drawings compliant with Japan, EU & AU standards — strict NDA and 2-tier QA/QC.',
  },
  '/tin-tuc': {
    titleVi: 'Tin tức, Sự kiện & Kiến thức BIM | GreenDS',
    titleEn: 'Tech Blog, Events & BIM Insights | GreenDS',
    descVi:
      'Cập nhật tin tức công nghệ BIM, hướng dẫn Archicad, ZWCAD, Enscape, GEO5 và các sự kiện hội thảo chuyên ngành AEC từ GreenDS.',
    descEn:
      'Latest BIM insights, Archicad, ZWCAD, Enscape, GEO5 tutorials, and AEC industry events from GreenDS.',
  },
  '/cuoc-thi-bim': {
    titleVi: 'Cuộc thi Archicad BIM Việt Nam | GreenDS',
    titleEn: 'Archicad BIM Competition Vietnam | GreenDS',
    descVi:
      'Sân chơi học thuật thường niên từ năm 2014 do GreenDS & Graphisoft đồng hành tổ chức dành cho sinh viên Kiến trúc & Xây dựng toàn quốc.',
    descEn:
      'Annual national BIM design competition since 2014 organized with Graphisoft for architecture and construction students across Vietnam.',
  },
  '/archicad-bim-competition': {
    titleVi: 'Cuộc thi Archicad BIM Competition | GreenDS',
    titleEn: 'Archicad BIM Competition Vietnam | GreenDS',
    descVi:
      'Khám phá thể lệ, lộ trình đào tạo Archicad miễn phí và quyền lợi sinh viên tại cuộc thi Archicad BIM Competition Việt Nam.',
    descEn:
      'Explore rules, free Archicad training rounds, and student benefits at Archicad BIM Competition Vietnam.',
  },
  '/ve-greends': {
    titleVi: 'Về GreenDS — Đối tác Chính thức Graphisoft tại Việt Nam',
    titleEn: 'About GreenDS — Official Graphisoft Partner in Vietnam',
    descVi:
      'Tìm hiểu câu chuyện, sứ mệnh, đội ngũ chuyên gia, khách hàng tiêu biểu và giải thưởng GRAPHISOFT Asia Best Seller của Green Dragon Solution.',
    descEn:
      'Discover Green Dragon Solution’s mission, BIM specialists, enterprise clients, and GRAPHISOFT Asia Best Seller recognition.',
  },
  '/lien-he': {
    titleVi: 'Liên hệ & Báo giá Bản quyền Phần mềm | GreenDS',
    titleEn: 'Contact & Software Licensing Quote | GreenDS',
    descVi:
      'Gửi yêu cầu báo giá bản quyền chính hãng, tư vấn triển khai BIM hoặc đào tạo doanh nghiệp — phản hồi nhanh trong 2 giờ làm việc.',
    descEn:
      'Request an official software quote, BIM consulting, or corporate training — fast specialist response within 2 business hours.',
  },
  '/bao-gia': {
    titleVi: 'Liên hệ & Báo giá Bản quyền Phần mềm | GreenDS',
    titleEn: 'Contact & Software Licensing Quote | GreenDS',
    descVi:
      'Nhận báo giá chính hãng Archicad, Enscape, V-Ray, ZWCAD, GEO5, Solibri và tư vấn lộ trình BIM từ đội ngũ chuyên gia GreenDS.',
    descEn:
      'Receive official quotes for Archicad, Enscape, V-Ray, ZWCAD, GEO5, Solibri and tailored BIM roadmaps from GreenDS.',
  },
  '/dung-thu': {
    titleVi: 'Đăng ký Dùng thử Phần mềm Bản quyền | GreenDS',
    titleEn: 'Start Your Free Licensed Software Trial | GreenDS',
    descVi:
      'Đăng ký trải nghiệm miễn phí phần mềm bản quyền Archicad, Enscape, ZWCAD, Solibri, GEO5 kèm hướng dẫn cài đặt từ kỹ sư GreenDS.',
    descEn:
      'Start a free official trial of Archicad, Enscape, ZWCAD, Solibri, or GEO5 with onboarding support from GreenDS engineers.',
  },
};

function setMetaAttr(selector, attr, value) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) el.setAttribute('property', prop);
    } else if (selector.includes('name=')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function SeoManager({ lang }) {
  const { pathname } = useLocation();
  const isVi = lang === 'vi';

  useEffect(() => {
    document.documentElement.lang = isVi ? 'vi' : 'en';

    const origin = window.location.origin || 'https://greends.com.vn';
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${origin}${cleanPath === '/' ? '/' : cleanPath}`;

    // Skip overriding dynamic NewsDetailPage title/meta (NewsDetailPage manages Article meta + JSON-LD)
    if (cleanPath.startsWith('/tin-tuc/')) {
      setCanonical(canonicalUrl);
      setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
      setMetaAttr('meta[property="og:locale"]', 'content', isVi ? 'vi_VN' : 'en_US');
      setJsonLd('greends-dynamic-schema', null);
      return;
    }

    // Dynamic Product Detail Meta & SoftwareApplication JSON-LD
    if (cleanPath.startsWith('/san-pham/')) {
      const slug = cleanPath.replace('/san-pham/', '');
      const prod = PRODUCTS.find((p) => p.slug === slug);
      if (prod) {
        const title = isVi
          ? `${prod.name} Bản quyền Chính hãng — ${prod.vendor} | GreenDS`
          : `${prod.name} Official License — ${prod.vendor} | GreenDS`;
        const desc = isVi ? prod.summaryVi || prod.taglineVi : prod.summaryEn || prod.taglineEn;
        const imgUrl = prod.heroImg
          ? prod.heroImg.startsWith('http')
            ? prod.heroImg
            : `${origin}${prod.heroImg.startsWith('/') ? '' : '/'}${prod.heroImg}`
          : `${origin}/images/wp/archicad-hero.jpg`;

        document.title = title;
        setCanonical(canonicalUrl);
        setMetaAttr('meta[name="description"]', 'content', desc);
        setMetaAttr('meta[property="og:title"]', 'content', title);
        setMetaAttr('meta[property="og:description"]', 'content', desc);
        setMetaAttr('meta[property="og:image"]', 'content', imgUrl);
        setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
        setMetaAttr('meta[property="og:locale"]', 'content', isVi ? 'vi_VN' : 'en_US');
        setMetaAttr('meta[name="twitter:title"]', 'content', title);
        setMetaAttr('meta[name="twitter:description"]', 'content', desc);

        setJsonLd('greends-dynamic-schema', {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: prod.name,
          applicationCategory: 'DesignApplication',
          operatingSystem: (prod.platforms || ['Windows', 'macOS']).join(', '),
          description: desc,
          image: imgUrl,
          url: canonicalUrl,
          brand: { '@type': 'Brand', name: prod.vendor },
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: COMPANY_INFO.nameEn },
          },
        });
        return;
      }
    }

    // Standard static routes
    const routeMeta = STATIC_META[cleanPath] || {
      titleVi: '404 — Không tìm thấy trang | GreenDS',
      titleEn: '404 — Page Not Found | GreenDS',
      descVi: STATIC_META['/'].descVi,
      descEn: STATIC_META['/'].descEn,
    };

    const title = isVi ? routeMeta.titleVi : routeMeta.titleEn;
    const desc = isVi ? routeMeta.descVi : routeMeta.descEn;
    const defaultImg = `${origin}/images/wp/archicad-hero.jpg`;

    document.title = title;
    setCanonical(canonicalUrl);
    setMetaAttr('meta[name="description"]', 'content', desc);
    setMetaAttr('meta[property="og:title"]', 'content', title);
    setMetaAttr('meta[property="og:description"]', 'content', desc);
    setMetaAttr('meta[property="og:image"]', 'content', defaultImg);
    setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaAttr('meta[property="og:locale"]', 'content', isVi ? 'vi_VN' : 'en_US');
    setMetaAttr('meta[name="twitter:title"]', 'content', title);
    setMetaAttr('meta[name="twitter:description"]', 'content', desc);

    // FAQPage JSON-LD on HomePage
    if (cleanPath === '/') {
      const faqs = UI_TEXT[lang]?.faqs || [];
      setJsonLd('greends-dynamic-schema', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    } else {
      setJsonLd('greends-dynamic-schema', null);
    }
  }, [pathname, lang, isVi]);

  return null;
}
