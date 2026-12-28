import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import ExcelJS from 'exceljs';
import {
  pingMysql,
  insertLeadMysql,
  syncPartnerLogoMysql,
  deletePartnerLogoMysql,
  syncProductOverrideMysql,
  syncSitePromoMysql,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = path.join(__dirname, 'data');
const FRONTEND_DIST = path.join(__dirname, '..', 'frontend', 'dist');
const UPLOADS_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'uploads');
const ADMIN_HTML = path.join(__dirname, '..', 'admin', 'index.html');
const LEADS_JSON = path.join(DATA_DIR, 'leads.json');
const LEADS_CSV = path.join(DATA_DIR, 'leads.csv');
const CMS_JSON = path.join(DATA_DIR, 'cms.json');
const WP_NEWS_INDEX = path.join(__dirname, '..', 'frontend', 'src', 'data', 'wpNewsIndex.json');
const SERVE_FRONTEND =
  process.env.SERVE_FRONTEND === 'true' ||
  process.env.NODE_ENV === 'production' ||
  !!process.env.RENDER ||
  !!process.env.KOYEB_SERVICE_NAME ||
  !!process.env.RAILWAY_ENVIRONMENT ||
  !!process.env.FLY_APP_NAME;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
};

const IS_PROD = process.env.NODE_ENV === 'production' || !!process.env.RENDER;
const SITE_ORIGIN = (process.env.SITE_ORIGIN || 'https://greends.com.vn').replace(/\/+$/, '');
const DEFAULT_ALLOWED_ORIGINS = [
  'https://greends.com.vn',
  'https://www.greends.com.vn',
  'https://greends-demo.onrender.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4000',
  'http://127.0.0.1:4000',
];
const ALLOWED_ORIGINS = new Set([
  ...DEFAULT_ALLOWED_ORIGINS,
  ...String(process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean),
]);

const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt', '.xml']);

function getSecurityHeaders(isHtml = false) {
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  };
  if (IS_PROD) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }
  if (isHtml) {
    headers['Content-Security-Policy'] = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
      "font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net",
      "img-src 'self' data: blob: https:",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://maps.google.com https://www.google.com",
      "connect-src 'self' https:",
    ].join('; ');
  }
  return headers;
}

function getCorsHeaders(req) {
  const origin = String(req?.headers?.origin || '').replace(/\/+$/, '');
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-token',
    Vary: 'Origin, Accept-Encoding',
  };
  if (!origin) return headers;
  if (ALLOWED_ORIGINS.has(origin) || (!IS_PROD && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin))) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

// Memory-safe IP Rate Limiter (sliding window)
const rateBuckets = new Map();
function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket?.remoteAddress || 'unknown';
}
function checkRateLimit(bucketKey, limit, windowMs) {
  const now = Date.now();
  const entry = rateBuckets.get(bucketKey);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(bucketKey, { count: 1, resetAt: now + windowMs });
    if (rateBuckets.size > 5000) {
      for (const [k, v] of rateBuckets) {
        if (now > v.resetAt) rateBuckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= limit) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeSvgContent(svgString) {
  return String(svgString || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject\b[^>]*>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\b(?:href|xlink:href)\s*=\s*(["'])\s*javascript:[^"']*\1/gi, '');
}

function serveStaticFile(req, res, filePath, cacheControl = 'public, max-age=3600') {
  try {
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) return false;
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const baseHeaders = {
      ...getSecurityHeaders(ext === '.html'),
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      Vary: 'Accept-Encoding',
    };
    const stat = fs.statSync(filePath);
    const acceptEnc = String(req?.headers?.['accept-encoding'] || '');
    if (COMPRESSIBLE_EXTS.has(ext) && stat.size > 1024 && (acceptEnc.includes('br') || acceptEnc.includes('gzip'))) {
      const raw = fs.readFileSync(filePath);
      if (acceptEnc.includes('br')) {
        const compressed = zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } });
        res.writeHead(200, { ...baseHeaders, 'Content-Encoding': 'br', 'Content-Length': compressed.length });
        res.end(compressed);
        return true;
      }
      const compressed = zlib.gzipSync(raw, { level: 6 });
      res.writeHead(200, { ...baseHeaders, 'Content-Encoding': 'gzip', 'Content-Length': compressed.length });
      res.end(compressed);
      return true;
    }
    res.writeHead(200, { ...baseHeaders, 'Content-Length': stat.size });
    fs.createReadStream(filePath).pipe(res);
    return true;
  } catch {
    return false;
  }
}

function buildDynamicSitemapXml() {
  const staticPaths = [
    { path: '/', priority: '1.0' },
    { path: '/san-pham', priority: '0.9' },
    { path: '/dich-vu', priority: '0.9' },
    { path: '/dich-vu/tu-van-trien-khai', priority: '0.8' },
    { path: '/dich-vu/dao-tao', priority: '0.8' },
    { path: '/dich-vu/gia-cong-ban-ve', priority: '0.8' },
    { path: '/tin-tuc', priority: '0.8' },
    { path: '/cuoc-thi-bim', priority: '0.8' },
    { path: '/ve-greends', priority: '0.8' },
    { path: '/lien-he', priority: '0.8' },
    { path: '/bao-gia', priority: '0.7' },
    { path: '/dung-thu', priority: '0.7' },
  ];
  const productSlugs = [
    'archicad', 'bimcloud', 'bimx', 'zwcad', 'catenda', 'solibri', 'bluebeam',
    'allplan', 'enscape', 'v-ray', 'corona', 'veras', 'd5-render', 'geo5', 'eptar',
  ];
  const cms = readCms();
  const customProdSlugs = (cms.customProducts || []).map((p) => p.slug).filter(Boolean);
  const allProdSlugs = Array.from(new Set([...productSlugs, ...customProdSlugs]));

  const urls = [
    ...staticPaths.map((u) => `  <url><loc>${SITE_ORIGIN}${u.path}</loc><priority>${u.priority}</priority></url>`),
    ...allProdSlugs.map((slug) => `  <url><loc>${SITE_ORIGIN}/san-pham/${encodeURIComponent(slug)}</loc><priority>0.8</priority></url>`),
  ];

  // Published custom CMS posts
  for (const post of cms.customPosts || []) {
    if ((post.status || 'published') === 'draft' || !post.slug || post.externalUrl) continue;
    urls.push(`  <url><loc>${SITE_ORIGIN}/tin-tuc/${encodeURIComponent(post.slug)}</loc><priority>0.7</priority></url>`);
  }

  // Published WordPress archive index (deduplicated)
  try {
    if (fs.existsSync(WP_NEWS_INDEX)) {
      const idxArr = JSON.parse(fs.readFileSync(WP_NEWS_INDEX, 'utf8'));
      const seen = new Set();
      for (const item of idxArr) {
        if (!item?.slug || seen.has(item.slug)) continue;
        seen.add(item.slug);
        urls.push(`  <url><loc>${SITE_ORIGIN}/tin-tuc/${encodeURIComponent(item.slug)}</loc><priority>0.6</priority></url>`);
      }
    }
  } catch {
    // fallback silently to static + custom URLs
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function getWpNewsStats() {
  try {
    if (!fs.existsSync(WP_NEWS_INDEX)) return { totalVi: 0, totalEn: 0, total: 0 };
    const arr = JSON.parse(fs.readFileSync(WP_NEWS_INDEX, 'utf8'));
    const totalVi = arr.filter((n) => n.lang === 'vi').length;
    const totalEn = arr.filter((n) => n.lang === 'en').length;
    return { totalVi, totalEn, total: arr.length };
  } catch {
    return { totalVi: 0, totalEn: 0, total: 0 };
  }
}

const ROLE_PASSWORDS = {
  admin: process.env.ADMIN_PASSWORD || 'greends2026',
  sale: process.env.SALE_PASSWORD || 'sale2026',
  marketing: process.env.MKT_PASSWORD || 'mkt2026',
};

// token -> { role, createdAt }
const activeSessions = new Map();

const LEGACY_PARTNER_LOGO_UPGRADE = {
  '/images/wp/banners/1.svg': '/images/wp/hero-logos/archicad.svg',
  '/images/wp/banners/2.svg': '/images/wp/hero-logos/bimcloud.svg',
  '/images/wp/banners/3.svg': '/images/wp/hero-logos/bimx.svg',
  '/images/wp/banners/4.svg': '/images/wp/hero-logos/catenda.svg',
  '/images/wp/banners/9.svg': '/images/wp/hero-logos/solibri.svg',
  '/images/wp/banners/10.svg': '/images/wp/hero-logos/geo5.svg',
  '/images/wp/banners/12.svg': '/images/wp/hero-logos/chaos-enscape.svg',
  '/images/wp/banners/13.svg': '/images/wp/hero-logos/chaos-vray.svg',
  '/images/wp/banners/7-1.svg': '/images/wp/hero-logos/eptar.svg',
};

const DEFAULT_PARTNER_LOGOS = [
  // Software Partners (category: 'software_partner') — tightly cropped, zero whitespace
  { id: 'sp-archicad', name: 'Graphisoft Archicad', category: 'software_partner', logo_url: '/images/wp/hero-logos/archicad.svg', website_url: '/san-pham/archicad', display_order: 1, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-bimcloud', name: 'Graphisoft BIMcloud', category: 'software_partner', logo_url: '/images/wp/hero-logos/bimcloud.svg', website_url: '/san-pham/bimcloud', display_order: 2, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-bimx', name: 'Graphisoft BIMx', category: 'software_partner', logo_url: '/images/wp/hero-logos/bimx.svg', website_url: '/san-pham/bimx', display_order: 3, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-catenda', name: 'Catenda (CDE)', category: 'software_partner', logo_url: '/images/wp/hero-logos/catenda.svg', website_url: '/san-pham/catenda', display_order: 4, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-solibri', name: 'Solibri', category: 'software_partner', logo_url: '/images/wp/hero-logos/solibri.svg', website_url: '/san-pham/solibri', display_order: 5, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-geo5', name: 'GEO5 (FINE)', category: 'software_partner', logo_url: '/images/wp/hero-logos/geo5.svg', website_url: '/san-pham/geo5', display_order: 6, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-enscape', name: 'Chaos Enscape', category: 'software_partner', logo_url: '/images/wp/hero-logos/chaos-enscape.svg', website_url: '/san-pham/enscape', display_order: 7, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-vray', name: 'Chaos V-Ray', category: 'software_partner', logo_url: '/images/wp/hero-logos/chaos-vray.svg', website_url: '/san-pham/v-ray', display_order: 8, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-zwcad', name: 'ZWCAD', category: 'software_partner', logo_url: '/images/wp/prod_zwcad.png', website_url: '/san-pham/zwcad', display_order: 9, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-allplan', name: 'Allplan', category: 'software_partner', logo_url: '/images/wp/prod_allplan.png', website_url: '/san-pham/allplan', display_order: 10, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-bluebeam', name: 'Bluebeam', category: 'software_partner', logo_url: '/images/wp/hero-logos/bluebeam.png', website_url: '/san-pham/bluebeam', display_order: 11, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'sp-eptar', name: 'EPTAR', category: 'software_partner', logo_url: '/images/wp/hero-logos/eptar.svg', website_url: '/san-pham/eptar', display_order: 12, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  // Enterprise Clients (category: 'enterprise_client')
  { id: 'ec-fpt', name: 'FPT Software', category: 'enterprise_client', logo_url: '/images/wp/banners/14-1.svg', website_url: '', display_order: 1, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-kume', name: 'Kume Design Asia', category: 'enterprise_client', logo_url: '/images/wp/banners/16-1.svg', website_url: '', display_order: 2, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-vacs', name: 'VACS', category: 'enterprise_client', logo_url: '/images/wp/banners/22.svg', website_url: '', display_order: 3, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-nsn', name: 'NSN', category: 'enterprise_client', logo_url: '/images/wp/banners/12-1.svg', website_url: '', display_order: 4, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-mitek', name: 'MiTek', category: 'enterprise_client', logo_url: '/images/wp/banners/18-1.svg', website_url: '', display_order: 5, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-sugiko', name: 'SUGIKO', category: 'enterprise_client', logo_url: '/images/wp/banners/23.svg', website_url: '', display_order: 6, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-evnpecc4', name: 'EVNPECC4', category: 'enterprise_client', logo_url: '/images/wp/banners/24.svg', website_url: '', display_order: 7, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-tecco2', name: 'TECCO 2', category: 'enterprise_client', logo_url: '/images/wp/banners/25.svg', website_url: '', display_order: 8, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-hoangtan', name: 'Hoàng Tấn', category: 'enterprise_client', logo_url: '/images/wp/banners/15.svg', website_url: '', display_order: 9, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-apc', name: 'APC', category: 'enterprise_client', logo_url: '/images/wp/banners/19.svg', website_url: '', display_order: 10, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-structerre', name: 'STRUCterre', category: 'enterprise_client', logo_url: '/images/wp/banners/20.svg', website_url: '', display_order: 11, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-bay', name: 'BAY Studio', category: 'enterprise_client', logo_url: '/images/wp/banners/21.svg', website_url: '', display_order: 12, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-sonthanh', name: 'Sơn Thành', category: 'enterprise_client', logo_url: '/images/wp/partners/Khach-hang-GreenDS.svg', website_url: '', display_order: 13, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-ahh', name: 'AHH', category: 'enterprise_client', logo_url: '/images/wp/partners/AHH_Khach-hang-GreenDS.svg', website_url: '', display_order: 14, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-laperle', name: 'LaPerle', category: 'enterprise_client', logo_url: '/images/wp/partners/LaPerle_Logo-1.svg', website_url: '', display_order: 15, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-planb', name: 'plan|B', category: 'enterprise_client', logo_url: '/images/wp/banners/10-1.svg', website_url: '', display_order: 16, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-aar', name: 'AAR', category: 'enterprise_client', logo_url: '/images/wp/banners/11-1.svg', website_url: '', display_order: 17, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
  { id: 'ec-bodc', name: 'BODC', category: 'enterprise_client', logo_url: '/images/wp/banners/9-1.svg', website_url: '', display_order: 18, is_active: true, created_at: '2026-01-01T00:00:00.000Z' },
];

const DEFAULT_CMS = {
  promoBanner: {
    enabled: true,
    badgeVi: 'ƯU ĐÃI HÃNG',
    textVi: 'Ưu đãi bản quyền Archicad & Enscape — Giảm đến 15% cho doanh nghiệp đăng ký trong tháng này',
    ctaVi: 'Liên hệ ngay →',
    badgeEn: 'VENDOR PROMO',
    textEn: 'Archicad & Enscape Business Bundle — Save up to 15% for teams registering this month',
    ctaEn: 'Contact Us →',
    link: '/bao-gia',
    autoDisableAfter: '',
  },
  homePromo: {
    enabled: true,
    tagVi: 'SỰ KIỆN & CỘNG ĐỒNG',
    tagEn: 'EVENTS & COMMUNITY',
    titleVi: 'IGNITE — Sự kiện ra mắt Archicad & OpenBIM mới nhất',
    titleEn: 'IGNITE — Discover What’s New in Archicad & OpenBIM',
    descVi: 'Cập nhật tính năng AI-enabled BIM, trình diễn quy trình OpenBIM thực tế cùng chuyên gia Graphisoft & GreenDS tại Việt Nam.',
    descEn: 'Explore AI-enabled BIM workflows and live OpenBIM showcases with Graphisoft & GreenDS experts in Vietnam.',
    ctaVi: 'Khám phá IGNITE',
    ctaEn: 'Explore IGNITE',
    link: 'https://ignite.greends.com.vn',
    image: '',
  },
  partnerLogos: DEFAULT_PARTNER_LOGOS,
  productOverrides: {},
  customProducts: [],
  customPosts: [],
  redirects301: [
    { id: 'r1', from: '/san-pham/archicad-27/', to: '/san-pham/archicad' },
    { id: 'r2', from: '/archicad/', to: '/san-pham/archicad' },
    { id: 'r3', from: '/lien-he/', to: '/bao-gia' },
  ],
  siteTranslations: {
    home: {
      heroTitleVi: 'Giải pháp phần mềm BIM & Render bản quyền hàng đầu Việt Nam',
      heroTitleEn: 'Vietnam’s Leading Authorized BIM & Rendering Software Partner',
      heroSubVi: 'Đối tác chiến lược của Graphisoft, Chaos, Fine Software — Đồng hành cùng 500+ doanh nghiệp kiến trúc, kết cấu và xây dựng.',
      heroSubEn: 'Strategic Partner of Graphisoft, Chaos, and Fine Software — Empowering 500+ AEC firms across Vietnam.',
      ctaPrimaryVi: 'Nhận Báo giá & Tư vấn',
      ctaPrimaryEn: 'Request Quote & Consultation',
      ctaSecondaryVi: 'Đăng ký Dùng thử 30 ngày',
      ctaSecondaryEn: 'Start 30-Day Free Trial',
      processTitleVi: 'Quy trình triển khai B2B 4 bước tại GreenDS',
      processTitleEn: '4-Step B2B Deployment Workflow at GreenDS',
      processStepsVi: '1. Khảo sát nhu cầu\n2. Đề xuất giải pháp & Báo giá VAT\n3. Cấp License & Đào tạo chuyển giao\n4. Hỗ trợ kỹ thuật trọn đời',
      processStepsEn: '1. Needs Assessment\n2. Solution Proposal & VAT Quote\n3. License Delivery & Onboarding\n4. Lifetime Technical Support',
    },
    services: {
      trainingTitleVi: 'Đào tạo BIM / Archicad doanh nghiệp',
      trainingTitleEn: 'Corporate BIM / Archicad Training',
      trainingDescVi: 'Chương trình đào tạo thực chiến chuẩn quốc tế trên dự án thật cho kiến trúc sư và kỹ sư.',
      trainingDescEn: 'Hands-on, project-based BIM training certified to international standards.',
      shopTitleVi: 'Gia công bản vẽ & Mô hình BIM (Shop Drawing)',
      shopTitleEn: 'BIM Modeling & Shop Drawing Services',
      shopDescVi: 'Dịch vụ dựng mô hình LOD 300–500, bóc tách khối lượng và xuất bản vẽ thi công chính xác.',
      shopDescEn: 'LOD 300–500 BIM authoring, quantity take-off, and construction shop drawings.',
      consultTitleVi: 'Tư vấn triển khai tiêu chuẩn BIM',
      consultTitleEn: 'BIM Implementation Consulting',
      consultDescVi: 'Xây dựng quy trình CDE, BEP và chuyển đổi số toàn diện cho ban quản lý dự án & tổng thầu.',
      consultDescEn: 'CDE, BEP standardization and digital transformation for PMOs and general contractors.',
    },
    aboutFaq: {
      aboutTitleVi: 'Về GreenDS — Công ty TNHH Giải pháp Rồng Xanh',
      aboutTitleEn: 'About GreenDS — Green Dragon Solution Co., Ltd',
      aboutDescVi: 'Official Partner cao nhất của Graphisoft tại Việt Nam với hơn 10 năm kinh nghiệm triển khai BIM.',
      aboutDescEn: 'Graphisoft’s Highest Official Partner in Vietnam with 10+ years of BIM delivery.',
      faqTitleVi: 'Câu hỏi thường gặp (Bản quyền, Hóa đơn VAT & Hỗ trợ)',
      faqTitleEn: 'Frequently Asked Questions (Licensing, VAT & Support)',
      faqItemsVi: 'H: GreenDS có xuất hóa đơn VAT không?\nĐ: Tất cả bản quyền đều có hóa đơn VAT 100% và chứng nhận chính hãng.',
      faqItemsEn: 'Q: Does GreenDS issue VAT invoices?\nA: Yes, all licenses include official VAT invoices and vendor certificates.',
    },
    navFooter: {
      menuGroup1Vi: 'BIM, CAD & CDE',
      menuGroup1En: 'BIM, CAD & CDE',
      menuGroup2Vi: 'Render & AI Trực quan',
      menuGroup2En: 'Rendering & AI Visualization',
      menuGroup3Vi: 'Địa kỹ thuật (Geotech)',
      menuGroup3En: 'Geotechnical Engineering',
      menuGroup4Vi: 'Tiện ích & Add-ons',
      menuGroup4En: 'Utilities & Add-ons',
      quoteTitleVi: 'Đăng ký Nhận Báo giá Bản quyền Phần mềm',
      quoteTitleEn: 'Request Official Software Quotation',
      trialTitleVi: 'Đăng ký Dùng thử Miễn phí Phần mềm',
      trialTitleEn: 'Register for Free Software Trial',
      footerDescVi: 'Công ty TNHH Giải pháp Rồng Xanh (GreenDS) — Đối tác phân phối phần mềm AEC bản quyền.',
      footerDescEn: 'Green Dragon Solution Co., Ltd (GreenDS) — Authorized AEC Software Distributor.',
      footerAddressVi: 'Tầng 3, An Phú Plaza, 117-119 Lý Chính Thắng, Q.3, TP.HCM',
      footerAddressEn: '3rd Floor, An Phu Plaza, 117-119 Ly Chinh Thang, Dist. 3, HCMC',
    },
  },
  settings: {
    zaloOaId: process.env.ZALO_OA_ID || 'greends-zalo-oa',
    hotline: process.env.HOTLINE || '0903 877 966',
    notifyEmail: process.env.NOTIFY_EMAIL || 'event@greends.com.vn',
    smtpEnabled: process.env.SMTP_ENABLED !== 'false',
    smtpHost: process.env.SMTP_HOST || 'mail.greends.com.vn',
    smtpPort: Number(process.env.SMTP_PORT || 465),
    smtpUser: process.env.SMTP_USER || 'event@greends.com.vn',
    smtpPass: process.env.SMTP_PASS || '',
  },
  staffAccounts: [
    { id: 'u-admin', name: 'Ban Giám đốc', email: 'director@greends.com.vn', role: 'admin', active: true, note: 'Toàn quyền hệ thống & Nhân sự', lastLoginAt: '' },
    { id: 'u-sale', name: 'Bộ phận Sale / Kinh doanh', email: 'sale@greends.com.vn', role: 'sale', active: true, note: 'Quản lý Leads CRM, Pipeline & Duyệt Mail', lastLoginAt: '' },
    { id: 'u-mkt', name: 'Bộ phận Marketing', email: 'marketing@greends.com.vn', role: 'marketing', active: true, note: 'Sản phẩm, Tin tức, Banner & Chuyển hướng URL', lastLoginAt: '' },
  ],
  auditLogs: [],
};

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(LEADS_JSON)) {
  fs.writeFileSync(LEADS_JSON, '[]', 'utf8');
}
if (!fs.existsSync(CMS_JSON)) {
  fs.writeFileSync(CMS_JSON, JSON.stringify(DEFAULT_CMS, null, 2), 'utf8');
}

function readCms() {
  try {
    const raw = fs.readFileSync(CMS_JSON, 'utf8');
    const parsed = JSON.parse(raw);
    const st = parsed.siteTranslations || {};
    return {
      ...DEFAULT_CMS,
      ...parsed,
      promoBanner: { ...DEFAULT_CMS.promoBanner, ...(parsed.promoBanner || {}) },
      homePromo: { ...DEFAULT_CMS.homePromo, ...(parsed.homePromo || {}) },
      partnerLogos: Array.isArray(parsed.partnerLogos) && parsed.partnerLogos.length > 0
        ? parsed.partnerLogos.map((l) =>
            l.category === 'software_partner' && LEGACY_PARTNER_LOGO_UPGRADE[l.logo_url]
              ? { ...l, logo_url: LEGACY_PARTNER_LOGO_UPGRADE[l.logo_url] }
              : l
          )
        : DEFAULT_PARTNER_LOGOS,
      settings: { ...DEFAULT_CMS.settings, ...(parsed.settings || {}) },
      siteTranslations: {
        home: { ...DEFAULT_CMS.siteTranslations.home, ...(st.home || {}) },
        services: { ...DEFAULT_CMS.siteTranslations.services, ...(st.services || {}) },
        aboutFaq: { ...DEFAULT_CMS.siteTranslations.aboutFaq, ...(st.aboutFaq || {}) },
        navFooter: { ...DEFAULT_CMS.siteTranslations.navFooter, ...(st.navFooter || {}) },
      },
    };
  } catch {
    return DEFAULT_CMS;
  }
}

function writeCms(cms) {
  fs.writeFileSync(CMS_JSON, JSON.stringify(cms, null, 2), 'utf8');
}

function appendAuditLog(cms, { actor, role, action, target = '', detail = '' }) {
  const logs = Array.isArray(cms.auditLogs) ? cms.auditLogs : [];
  logs.unshift({
    id: `log-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    at: new Date().toISOString(),
    actor: actor || role || 'system',
    role: role || 'admin',
    action,
    target,
    detail,
  });
  cms.auditLogs = logs.slice(0, 100);
}

const SETTINGS_KEY = crypto
  .createHash('sha256')
  .update(process.env.SETTINGS_SECRET || 'greends-aes-256-internal-key-2026')
  .digest();

function encryptSecret(plain) {
  const s = String(plain || '');
  if (!s) return '';
  if (s.startsWith('enc:v1:')) return s;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', SETTINGS_KEY, iv);
  const enc = Buffer.concat([cipher.update(s, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:v1:${iv.toString('hex')}:${tag.toString('hex')}:${enc.toString('hex')}`;
}

function decryptSecret(val) {
  const s = String(val || '');
  if (!s) return '';
  if (!s.startsWith('enc:v1:')) return s;
  try {
    const [, , ivHex, tagHex, dataHex] = s.split(':');
    const decipher = crypto.createDecipheriv('aes-256-gcm', SETTINGS_KEY, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    return Buffer.concat([decipher.update(Buffer.from(dataHex, 'hex')), decipher.final()]).toString('utf8');
  } catch {
    return '';
  }
}

function normalizeRedirectPath(p) {
  let s = String(p || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) {
    try {
      s = new URL(s).pathname;
    } catch {
      return s.toLowerCase();
    }
  }
  s = s.replace(/\/+/g, '/').toLowerCase();
  if (!s.startsWith('/')) s = '/' + s;
  if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
  return s;
}

function wouldCreateRedirectLoop(rules, fromPath, toPath) {
  const normFrom = normalizeRedirectPath(fromPath);
  const normTo = normalizeRedirectPath(toPath);
  if (!normFrom || !normTo || normFrom === normTo) return true;
  const nextMap = new Map();
  for (const r of rules || []) {
    nextMap.set(normalizeRedirectPath(r.from), normalizeRedirectPath(r.to));
  }
  nextMap.set(normFrom, normTo);
  const visited = new Set([normFrom]);
  let cur = normTo;
  while (cur) {
    if (visited.has(cur)) return true;
    visited.add(cur);
    cur = nextMap.get(cur);
  }
  return false;
}

function sanitizeHtmlBasic(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function getSafePublicCms() {
  const cms = readCms();
  const {
    smtpPass,
    smtpUser,
    smtpHost,
    smtpPort,
    telegramEnabled,
    telegramBotToken,
    telegramChatId,
    webhookUrl,
    ...publicSettings
  } = cms.settings || {};
  const { staffAccounts, ...restCms } = cms;
  const todayStr = new Date().toISOString().slice(0, 10);
  const promoBanner = { ...(restCms.promoBanner || {}) };
  if (promoBanner.autoDisableAfter && todayStr > promoBanner.autoDisableAfter) {
    promoBanner.enabled = false;
  }
  const customPosts = (restCms.customPosts || []).filter((p) => (p.status || 'published') !== 'draft');
  const partnerLogos = (restCms.partnerLogos || [])
    .filter((l) => l.is_active !== false && l.is_active !== 0)
    .sort((a, b) => Number(a.display_order || 99) - Number(b.display_order || 99));
  return {
    ...restCms,
    promoBanner,
    homePromo: { ...DEFAULT_CMS.homePromo, ...(restCms.homePromo || {}) },
    partnerLogos,
    customPosts,
    settings: publicSettings,
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(String(email || '').trim());
}

function isValidVnPhone(phone) {
  const cleaned = String(phone || '').replace(/[\s.\-()]/g, '');
  return /^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(cleaned);
}

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildMailer(settings) {
  const smtpPass = decryptSecret(settings?.smtpPass) || process.env.SMTP_PASS || '';
  if (!settings?.smtpEnabled || !settings?.smtpHost || !settings?.smtpUser || !smtpPass) {
    return null;
  }
  const port = Number(settings.smtpPort || 465);
  return nodemailer.createTransport({
    host: settings.smtpHost,
    port,
    secure: port === 465,
    auth: { user: settings.smtpUser, pass: smtpPass },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
}

function getEmailBrandAssets(settings) {
  const saleTo = settings?.notifyEmail || 'event@greends.com.vn';
  const hotline = settings?.hotline || '0903 877 966';
  const logoPath = path.join(__dirname, '..', 'frontend', 'public', 'images', 'wp', 'greends-logo-main.png');
  const heroPath = path.join(__dirname, '..', 'frontend', 'public', 'images', 'wp', 'archicad-hero.jpg');
  const hasLogo = fs.existsSync(logoPath);
  const hasHero = fs.existsSync(heroPath);
  const logoHtml = hasLogo
    ? `<div style="display:inline-block;background:#ffffff;padding:8px 14px;border-radius:10px;"><img src="cid:greends-logo" alt="GreenDS" style="height:36px;width:auto;display:block;" /></div>`
    : `<span style="font-weight:800;font-size:20px;color:#ffffff;">GreenDS</span>`;
  const footerHtml = `
    <div style="background:#0b2216;color:#cbd5e1;padding:18px 24px;font-size:12px;line-height:1.6;">
      <div style="color:#4ade80;font-weight:bold;margin-bottom:4px;">CÔNG TY TNHH GIẢI PHÁP RỒNG XANH (GREENDS)</div>
      <div>Official Partner cao nhất của Graphisoft tại Việt Nam</div>
      <div style="margin-top:6px;color:#94a3b8;">
        • Trụ sở chính: Tầng 3, An Phú Plaza, 117-119 Lý Chính Thắng, Q.3, TP.HCM<br/>
        • BIM Office: 90 Võ Thành Trang, Q. Tân Bình, TP.HCM · VP Đà Nẵng: 36 Trần Phú, Hải Châu<br/>
        • Hotline: <strong style="color:#ffffff;">${escapeHtml(hotline)}</strong> · Email: <strong style="color:#ffffff;">${escapeHtml(saleTo)}</strong>
      </div>
    </div>
  `;
  return { saleTo, hotline, logoPath, heroPath, hasLogo, hasHero, logoHtml, footerHtml };
}

function getReqLabel(requestType) {
  if (requestType === 'trial') return 'Đăng ký Dùng thử Miễn phí';
  if (requestType === 'training') return 'Tư vấn Đào tạo BIM / Archicad';
  if (requestType === 'outsourcing') return 'Gia công Bản vẽ (Shop Drawing)';
  if (requestType === 'consult') return 'Tư vấn Giải pháp BIM';
  return 'Liên hệ & Báo giá Bản quyền';
}

async function sendSaleNotificationEmail(lead, settings) {
  const transporter = buildMailer(settings);
  if (!transporter) return;
  const { saleTo, logoPath, hasLogo, logoHtml, footerHtml } = getEmailBrandAssets(settings);
  const fromHeader = `"GreenDS — Green Dragon Solution" <${settings.smtpUser}>`;
  const reqLabel = getReqLabel(lead.requestType);

  await transporter.sendMail({
    from: fromHeader,
    to: saleTo,
    replyTo: lead.email,
    subject: `[GreenDS CRM] Khách mới ${lead.fullName} — ${lead.product.toUpperCase()} (${lead.leadId})`,
    attachments: hasLogo ? [{ filename: 'greends-logo.png', path: logoPath, cid: 'greends-logo' }] : [],
    html: `
      <div style="background:#f1f5f9;padding:24px 12px;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;box-shadow:0 4px 16px rgba(15,23,42,0.06);">
          <div style="background:linear-gradient(135deg,#0b2216,#14532d);padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0"><tr>
              <td>${logoHtml}</td>
              <td align="right" style="vertical-align:middle;">
                <span style="display:inline-block;background:#facc15;color:#422006;font-size:11px;font-weight:800;padding:5px 12px;border-radius:999px;text-transform:uppercase;">Chờ duyệt gửi mail khách</span>
              </td>
            </tr></table>
            <h2 style="margin:14px 0 4px;color:#ffffff;font-size:19px;">Yêu cầu ${escapeHtml(reqLabel)}</h2>
            <p style="margin:0;color:#a7f3d0;font-size:13px;">Mã hồ sơ: <strong>${escapeHtml(lead.leadId)}</strong> · ${new Date(lead.createdAt).toLocaleString('vi-VN')}</p>
          </div>
          <div style="padding:24px;">
            <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse;font-size:14px;color:#0f172a;">
              <tr style="border-bottom:1px solid #e2e8f0;"><td width="36%" style="color:#64748b;font-weight:bold;">Họ và tên</td><td style="font-weight:bold;">${escapeHtml(lead.fullName)}</td></tr>
              <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Số điện thoại</td><td><a href="tel:${escapeHtml(lead.phone)}" style="color:#14532d;font-weight:bold;text-decoration:none;">${escapeHtml(lead.phone)}</a></td></tr>
              <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Email</td><td><a href="mailto:${escapeHtml(lead.email)}" style="color:#16a34a;text-decoration:none;">${escapeHtml(lead.email)}</a></td></tr>
              <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Doanh nghiệp</td><td>${escapeHtml(lead.company || 'Không ghi')}</td></tr>
              ${lead.taxCode ? `<tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Mã số thuế (MST)</td><td style="font-weight:bold;">${escapeHtml(lead.taxCode)}</td></tr>` : ''}
              <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Phần mềm quan tâm</td><td><span style="background:#ecfdf5;color:#14532d;border:1px solid #a7f3d0;padding:3px 10px;border-radius:999px;font-weight:800;font-size:12px;text-transform:uppercase;">${escapeHtml(lead.product)}</span></td></tr>
              <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b;font-weight:bold;">Nhu cầu</td><td>${escapeHtml(reqLabel)}</td></tr>
              <tr><td style="color:#64748b;font-weight:bold;vertical-align:top;">Ghi chú khách</td><td>${escapeHtml(lead.notes || 'Không có')}</td></tr>
            </table>
            <p style="margin-top:16px;font-size:12px;color:#64748b;text-align:center;">Vào <strong>Admin Portal → Quản lý Leads</strong> để bấm <strong>"Duyệt &amp; Gửi Mail Khách"</strong> sau khi kiểm tra hồ sơ.</p>
          </div>
          ${footerHtml}
        </div>
      </div>
    `,
  });
}

async function sendCustomerApprovalEmail(lead, settings) {
  const transporter = buildMailer(settings);
  if (!transporter) throw new Error('Chưa bật hoặc thiếu cấu hình SMTP.');
  const { hotline, logoPath, heroPath, hasLogo, hasHero, logoHtml, footerHtml } = getEmailBrandAssets(settings);
  const fromHeader = `"GreenDS — Green Dragon Solution" <${settings.smtpUser}>`;
  const reqLabel = getReqLabel(lead.requestType);
  const attachments = [];
  if (hasLogo) attachments.push({ filename: 'greends-logo.png', path: logoPath, cid: 'greends-logo' });
  if (hasHero) attachments.push({ filename: 'greends-banner.jpg', path: heroPath, cid: 'greends-banner' });

  await transporter.sendMail({
    from: fromHeader,
    to: lead.email,
    subject: `[GreenDS] Xác nhận tiếp nhận yêu cầu ${lead.leadId} — ${lead.product.toUpperCase()}`,
    attachments,
    html: `
      <div style="background:#f1f5f9;padding:24px 12px;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;box-shadow:0 4px 16px rgba(15,23,42,0.06);">
          <div style="background:linear-gradient(135deg,#0b2216,#14532d);padding:20px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0"><tr>
              <td>${logoHtml}</td>
              <td align="right" style="color:#a7f3d0;font-size:11px;font-weight:bold;letter-spacing:0.5px;">GRAPHISOFT OFFICIAL PARTNER</td>
            </tr></table>
          </div>
          ${hasHero ? `<img src="cid:greends-banner" alt="GreenDS BIM Solutions" style="width:100%;max-height:210px;object-fit:cover;display:block;" />` : ''}
          <div style="padding:24px;color:#0f172a;font-size:14px;line-height:1.65;">
            <h2 style="margin:0 0 10px;color:#14532d;font-size:21px;">Cảm ơn ${escapeHtml(lead.fullName)} đã liên hệ GreenDS!</h2>
            <p style="margin:0 0 16px;color:#334155;">
              Đội ngũ chuyên gia của <strong>Công ty TNHH Giải Pháp Rồng Xanh (GreenDS)</strong> đã tiếp nhận và duyệt hồ sơ tư vấn của bạn:
            </p>
            <div style="background:#faf9f6;border:1px solid #d1fae5;border-radius:12px;padding:14px 18px;margin-bottom:18px;">
              <div><strong>Mã hồ sơ:</strong> <span style="color:#16a34a;font-weight:800;">${escapeHtml(lead.leadId)}</span></div>
              <div><strong>Sản phẩm quan tâm:</strong> <span style="text-transform:uppercase;font-weight:bold;">${escapeHtml(lead.product)}</span></div>
              <div><strong>Hình thức yêu cầu:</strong> ${escapeHtml(reqLabel)}</div>
              ${lead.company ? `<div><strong>Doanh nghiệp:</strong> ${escapeHtml(lead.company)}${lead.taxCode ? ` (MST: ${escapeHtml(lead.taxCode)})` : ''}</div>` : ''}
            </div>
            <div style="font-weight:bold;color:#14532d;margin-bottom:8px;">Quy trình hỗ trợ tiếp theo:</div>
            <div style="font-size:13px;color:#475569;">
              <div>1. Chuyên viên kỹ thuật &amp; kinh doanh sẽ liên hệ lại với bạn trong vòng <strong>24h làm việc</strong>.</div>
              <div>2. Tư vấn giải pháp bản quyền tối ưu chi phí, demo thực tế và hỗ trợ cài đặt / đào tạo chuẩn hãng.</div>
            </div>
            <div style="margin-top:22px;text-align:center;">
              <a href="tel:${escapeHtml(hotline.replace(/\s+/g, ''))}" style="display:inline-block;background:#16a34a;color:#ffffff;font-weight:bold;font-size:13px;padding:12px 24px;border-radius:999px;text-decoration:none;">Gọi Hotline hỗ trợ: ${escapeHtml(hotline)}</a>
            </div>
          </div>
          ${footerHtml}
        </div>
      </div>
    `,
  });
}

function slugify(input) {
  return String(input || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function csvCell(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  return `"${s.replace(/"/g, '""')}"`;
}

function writeLeads(leads) {
  fs.writeFileSync(LEADS_JSON, JSON.stringify(leads, null, 2), 'utf8');
  const header = '\uFEFFleadId,createdAt,status,fullName,phone,email,company,taxCode,product,requestType,notes,internalNote\n';
  const rows = leads
    .map((l) =>
      [
        l.leadId,
        l.createdAt,
        l.status || 'new',
        l.fullName,
        l.phone,
        l.email,
        l.company,
        l.taxCode || '',
        l.product,
        l.requestType,
        l.notes,
        l.internalNote || '',
      ]
        .map(csvCell)
        .join(',')
    )
    .join('\n');
  fs.writeFileSync(LEADS_CSV, header + (rows ? rows + '\n' : ''), 'utf8');
}

function readLeads() {
  try {
    const raw = fs.readFileSync(LEADS_JSON, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((l) => ({ status: 'new', internalNote: '', ...l }))
      : [];
  } catch {
    return [];
  }
}

if (!fs.existsSync(LEADS_CSV)) {
  writeLeads(readLeads());
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const reqObj = res.__req || null;
  const normalized =
    payload && typeof payload === 'object' && payload.ok === false
      ? { success: false, message: payload.message || payload.error || 'Request failed', ...payload }
      : payload;
  const jsonStr = JSON.stringify(normalized);
  const headers = {
    ...getSecurityHeaders(false),
    ...getCorsHeaders(reqObj),
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  };
  const acceptEnc = String(reqObj?.headers?.['accept-encoding'] || '');
  if (status !== 204 && jsonStr.length > 1024 && (acceptEnc.includes('br') || acceptEnc.includes('gzip'))) {
    const raw = Buffer.from(jsonStr, 'utf8');
    if (acceptEnc.includes('br')) {
      const compressed = zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } });
      res.writeHead(status, { ...headers, 'Content-Encoding': 'br', 'Content-Length': compressed.length });
      return res.end(compressed);
    }
    const compressed = zlib.gzipSync(raw, { level: 6 });
    res.writeHead(status, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': compressed.length });
    return res.end(compressed);
  }
  res.writeHead(status, headers);
  res.end(status === 204 ? '' : jsonStr);
}

function getSession(req, url) {
  const token = req.headers['x-admin-token'] || url.searchParams.get('token') || '';
  return activeSessions.get(token) || null;
}

function parseBody(req, maxBytes = 25_000_000) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function computeDashboardStats(leads, daysParam = 14) {
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const weekAgo = new Date(now.getTime() - 7 * 86400_000);
  const monthPrefix = todayStr.slice(0, 7);
  const days = [7, 14, 30].includes(Number(daysParam)) ? Number(daysParam) : 14;

  // Daily counts for last N days (7, 14, or 30)
  const dailyChart = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400_000);
    const key = d.toISOString().slice(0, 10);
    const count = leads.filter((l) => String(l.createdAt || '').startsWith(key)).length;
    dailyChart.push({ date: key.slice(5), count });
  }

  // Top products (supports multi-product selection)
  const prodCount = {};
  for (const l of leads) {
    const items = Array.isArray(l.products) && l.products.length
      ? l.products
      : String(l.product || 'other').split(',').map((s) => s.trim()).filter(Boolean);
    for (const k of items) {
      prodCount[k] = (prodCount[k] || 0) + 1;
    }
  }
  const topProducts = Object.entries(prodCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([slug, count]) => ({ slug, count }));

  const recentLeads = leads.slice(0, 8).map((l) => ({
    leadId: l.leadId,
    fullName: l.fullName,
    company: l.company,
    phone: l.phone,
    email: l.email,
    product: l.product,
    requestType: l.requestType,
    status: l.status || 'new',
    createdAt: l.createdAt,
    customerEmailSent: !!l.customerEmailSent,
  }));

  return {
    total: leads.length,
    today: leads.filter((l) => String(l.createdAt || '').startsWith(todayStr)).length,
    week: leads.filter((l) => new Date(l.createdAt) >= weekAgo).length,
    month: leads.filter((l) => String(l.createdAt || '').startsWith(monthPrefix)).length,
    new: leads.filter((l) => (l.status || 'new') === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted' || l.status === 'quoted').length,
    won: leads.filter((l) => l.status === 'won').length,
    days,
    dailyChart,
    topProducts,
    recentLeads,
  };
}

const server = http.createServer(async (req, res) => {
  res.__req = req;
  try {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  // Dynamic XML Sitemap (products + services + published blog posts)
  if (req.method === 'GET' && url.pathname === '/sitemap.xml') {
    const xml = buildDynamicSitemapXml();
    const acceptEnc = String(req.headers['accept-encoding'] || '');
    const headers = {
      ...getSecurityHeaders(false),
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      Vary: 'Accept-Encoding',
    };
    if (acceptEnc.includes('gzip')) {
      const gz = zlib.gzipSync(Buffer.from(xml, 'utf8'));
      res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
      return res.end(gz);
    }
    res.writeHead(200, headers);
    return res.end(xml);
  }

  // Standalone Internal Admin Portal (available at /admin always, and at / in local backend-only dev mode)
  const isAdminRoute =
    url.pathname === '/admin' ||
    url.pathname === '/admin/' ||
    url.pathname === '/admin/login' ||
    (!SERVE_FRONTEND && url.pathname === '/');
  if (req.method === 'GET' && isAdminRoute) {
    if (serveStaticFile(req, res, ADMIN_HTML, 'no-store')) return;
  }

  // Runtime uploaded images (served directly from UPLOADS_DIR so new Admin uploads show immediately)
  if (req.method === 'GET' && url.pathname.startsWith('/images/uploads/')) {
    const safeName = path.basename(decodeURIComponent(url.pathname));
    const uploadPath = path.join(UPLOADS_DIR, safeName);
    if (serveStaticFile(req, res, uploadPath, 'public, max-age=86400')) return;
  }

  if (req.method === 'GET' && url.pathname === '/greends-logo.png') {
    const logoFile = path.join(__dirname, '..', 'frontend', 'public', 'images', 'wp', 'greends-logo-main.png');
    if (serveStaticFile(req, res, logoFile, 'public, max-age=86400')) return;
  }

  // Public Website (React SPA + static assets + SEO 301 Redirects) when running in single-server production mode
  if (req.method === 'GET' && SERVE_FRONTEND && !url.pathname.startsWith('/api/')) {
    const cmsPublic = readCms();
    const normPath = normalizeRedirectPath(url.pathname);
    const redirectRule = (cmsPublic.redirects301 || []).find(
      (r) => normalizeRedirectPath(r.from) === normPath
    );
    if (redirectRule && redirectRule.to) {
      res.writeHead(301, { ...getSecurityHeaders(false), Location: redirectRule.to });
      return res.end();
    }

    if (fs.existsSync(FRONTEND_DIST)) {
      const reqRel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
      if (reqRel) {
        const candidate = path.resolve(FRONTEND_DIST, reqRel);
        if (candidate.startsWith(path.resolve(FRONTEND_DIST))) {
          const isHashedAsset = reqRel.startsWith('assets/');
          if (serveStaticFile(req, res, candidate, isHashedAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=3600')) {
            return;
          }
        }
      }
      const indexHtml = path.join(FRONTEND_DIST, 'index.html');
      if (serveStaticFile(req, res, indexHtml, 'no-store, no-cache, must-revalidate')) return;
    }
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    const leadsCount = readLeads().length;
    const cmsOk = !!readCms();
    const mysqlStatus = await pingMysql();
    const healthy = cmsOk && (!mysqlStatus.enabled || mysqlStatus.ok);
    return sendJson(res, healthy ? 200 : 503, {
      ok: healthy,
      status: healthy ? 'ok' : 'degraded',
      storage: mysqlStatus.enabled ? (mysqlStatus.ok ? 'mysql' : 'mysql-error') : cmsOk ? 'json-ready' : 'degraded',
      count: leadsCount,
      uptimeSec: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/cms/public') {
    return sendJson(
      res,
      200,
      { ok: true, cms: getSafePublicCms() },
      { 'Cache-Control': 'public, max-age=10, stale-while-revalidate=60' }
    );
  }

  // Admin Login with Role Support (admin / sale / marketing) + Brute-force Rate Limit (10 req / 15 min)
  if (req.method === 'POST' && url.pathname === '/api/admin/login') {
    const rl = checkRateLimit(`login:${getClientIp(req)}`, 10, 15 * 60 * 1000);
    if (!rl.allowed) {
      return sendJson(
        res,
        429,
        { ok: false, error: 'Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau ít phút.' },
        { 'Retry-After': String(rl.retryAfterSec) }
      );
    }
    try {
      const body = await parseBody(req);
      const pwd = String(body.password || '');
      const cms = readCms();
      const list = Array.isArray(cms.staffAccounts) ? cms.staffAccounts : [];
      let matchedStaff = list.find((u) => u.active !== false && u.password && u.password === pwd);
      let matchedRole = matchedStaff?.role;
      if (!matchedRole) {
        matchedRole = Object.entries(ROLE_PASSWORDS).find(([, pass]) => pass === pwd)?.[0];
        if (matchedRole) {
          matchedStaff = list.find((u) => u.active !== false && u.role === matchedRole) || null;
        }
      }
      if (!matchedRole) {
        return sendJson(res, 401, { ok: false, error: 'Mật khẩu quản trị không đúng hoặc tài khoản đã bị khóa.' });
      }
      if (matchedStaff) {
        matchedStaff.lastLoginAt = new Date().toISOString();
      }
      const actorName = matchedStaff?.name || matchedRole;
      appendAuditLog(cms, {
        actor: actorName,
        role: matchedRole,
        action: 'LOGIN',
        target: matchedStaff?.email || matchedRole,
        detail: 'Đăng nhập vào hệ thống quản trị',
      });
      writeCms(cms);

      const token = crypto.randomBytes(24).toString('hex');
      const userId = matchedStaff?.id || `role-${matchedRole}`;
      activeSessions.set(token, {
        userId,
        role: matchedRole,
        name: actorName,
        createdAt: Date.now(),
      });
      return sendJson(res, 200, {
        ok: true,
        token,
        role: matchedRole,
        userId,
        name: actorName,
        mustChangePassword: !!matchedStaff?.mustChangePassword,
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // Public Lead Submission (Rate Limited: 10 req / hour / IP + Honeypot)
  if (req.method === 'POST' && url.pathname === '/api/leads') {
    const rl = checkRateLimit(`lead:${getClientIp(req)}`, 10, 60 * 60 * 1000);
    if (!rl.allowed) {
      return sendJson(
        res,
        429,
        { ok: false, error: 'Bạn đã gửi quá nhiều yêu cầu trong giờ qua. Vui lòng thử lại sau hoặc gọi Hotline 0903 877 966.' },
        { 'Retry-After': String(rl.retryAfterSec) }
      );
    }
    try {
      const body = await parseBody(req);
      const fullName = String(body.fullName || '').trim();
      const phone = String(body.phone || '').trim();
      const email = String(body.email || '').trim();
      const company = String(body.company || '').trim();
      const taxCode = String(body.taxCode || '').trim();
      const customerType = body.customerType === 'individual' ? 'individual' : 'business';
      const referralSource = String(body.referralSource || '').trim();
      const licenseQty = String(body.licenseQty || '').trim();
      const rawProducts = Array.isArray(body.products)
        ? body.products
        : String(body.product || '').split(',');
      const products = rawProducts.map((s) => String(s || '').trim()).filter(Boolean);
      const product = products.join(', ');
      const requestType = String(body.requestType || 'quote').trim();
      const notes = String(body.notes || '').trim();

      if (body.website) {
        return sendJson(res, 400, { ok: false, error: 'Yêu cầu không hợp lệ.' });
      }
      if (!fullName || fullName.length < 2) {
        return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập Họ và tên hợp lệ (ít nhất 2 ký tự).' });
      }
      if (!isValidVnPhone(phone)) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Số điện thoại không đúng chuẩn Việt Nam (VD: 0903 877 966 hoặc +84903877966).',
        });
      }
      if (!isValidEmail(email)) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Địa chỉ Email không hợp lệ (VD: name@company.com).',
        });
      }

      if (taxCode && !/^\d{10}(-\d{3})?$/.test(taxCode)) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Mã số thuế không hợp lệ (10 số hoặc 10-3 số).',
        });
      }

      const now = new Date();
      const leadId = `GDS-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

      const lead = {
        leadId,
        createdAt: now.toISOString(),
        status: 'new',
        fullName,
        phone,
        email,
        company,
        customerType,
        referralSource,
        licenseQty,
        taxCode,
        product,
        products,
        requestType,
        notes,
        internalNote: '',
        customerEmailSent: false,
      };

      const leads = readLeads();
      leads.unshift(lead);
      writeLeads(leads);
      insertLeadMysql(lead).catch((e) => console.warn(`[MySQL LEAD WARN] ${leadId}:`, e.message));
      console.log(`[LEAD] ${leadId} | ${fullName} | ${phone} | ${product}`);

      // Notify internal Sale team immediately via Email (SMTP); customer email waits for staff approval
      const currentCms = readCms();
      sendSaleNotificationEmail(lead, currentCms.settings)
        .then(() => console.log(`[EMAIL SALE OK] Notified staff for ${leadId}`))
        .catch((err) => console.error(`[EMAIL SALE ERROR] ${leadId}:`, err.message));

      return sendJson(res, 201, {
        ok: true,
        leadId,
        message: 'Đã lưu thông tin liên hệ thành công.',
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // All routes below require Admin Session
  const session = getSession(req, url);
  if (!session) {
    return sendJson(res, 401, { ok: false, error: 'Chưa đăng nhập quản trị.' });
  }

  // Role-based permissions (enforced server-side, not just hidden in UI)
  const isCmsWrite = url.pathname.startsWith('/api/cms/') && req.method !== 'GET';
  const isLeadWrite =
    url.pathname.startsWith('/api/leads/') && (req.method === 'PATCH' || req.method === 'DELETE');
  if (isCmsWrite && !['admin', 'marketing'].includes(session.role)) {
    return sendJson(res, 403, { ok: false, error: 'Vai trò của bạn không có quyền sửa nội dung website.' });
  }
  if (isLeadWrite && !['admin', 'sale'].includes(session.role)) {
    return sendJson(res, 403, { ok: false, error: 'Vai trò của bạn không có quyền xử lý hồ sơ khách hàng.' });
  }

  // Leads List + Dashboard Stats
  if (req.method === 'GET' && url.pathname === '/api/leads') {
    const all = readLeads();
    const statusFilter = url.searchParams.get('status') || '';
    const typeFilter = url.searchParams.get('requestType') || '';
    const q = (url.searchParams.get('q') || '').trim().toLowerCase();

    const filtered = all.filter((l) => {
      if (statusFilter && statusFilter !== 'all' && (l.status || 'new') !== statusFilter) return false;
      if (typeFilter && typeFilter !== 'all' && l.requestType !== typeFilter) return false;
      if (q) {
        const hay = `${l.leadId} ${l.fullName} ${l.phone} ${l.email} ${l.company} ${l.product}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const daysParam = Number(url.searchParams.get('days') || 14);
    return sendJson(res, 200, {
      ok: true,
      role: session.role,
      leads: filtered,
      stats: computeDashboardStats(all, daysParam),
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/leads/export.xlsx') {
    const expLang = url.searchParams.get('lang') === 'en' ? 'en' : 'vi';
    const isVi = expLang === 'vi';
    const all = readLeads();
    const statusMap = {
      new: isVi ? 'Mới tiếp nhận' : 'New',
      contacted: isVi ? 'Đang tư vấn' : 'Contacted',
      quoted: isVi ? 'Đã gửi báo giá' : 'Quoted',
      won: isVi ? 'Đã chốt hợp đồng' : 'Won',
      closed: isVi ? 'Đóng / Hủy' : 'Closed',
    };
    const typeMap = {
      quote: isVi ? 'Liên hệ / Báo giá' : 'Quote / Contact',
      trial: isVi ? 'Đăng ký Dùng thử' : 'Free Trial',
      training: isVi ? 'Tư vấn Đào tạo' : 'BIM Training',
      outsourcing: isVi ? 'Gia công Bản vẽ' : 'Shop Drawing',
      consult: isVi ? 'Tư vấn BIM' : 'BIM Consultation',
    };

    const wb = new ExcelJS.Workbook();
    wb.creator = 'GreenDS CRM';
    const ws = wb.addWorksheet(isVi ? 'Danh sách Khách hàng' : 'Customer Leads', {
      views: [{ state: 'frozen', ySplit: 4 }],
    });

    // Title Row
    ws.mergeCells('A1:M1');
    const titleCell = ws.getCell('A1');
    titleCell.value = isVi
      ? 'BÁO CÁO DANH SÁCH KHÁCH HÀNG — GREENDS CRM'
      : 'CUSTOMER LEADS REPORT — GREENDS CRM';
    titleCell.font = { name: 'Calibri', size: 15, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF14532D' } };
    titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(1).height = 30;

    // Subtitle Row
    ws.mergeCells('A2:M2');
    const subCell = ws.getCell('A2');
    subCell.value = isVi
      ? `Ngày xuất: ${new Date().toLocaleString('vi-VN')} | Tổng số hồ sơ: ${all.length}`
      : `Exported: ${new Date().toLocaleString('en-US')} | Total leads: ${all.length}`;
    subCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: 'FF334155' } };
    subCell.alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(2).height = 20;

    const headers = isVi
      ? ['STT', 'Mã hồ sơ', 'Ngày đăng ký', 'Trạng thái', 'Họ và tên', 'Số điện thoại', 'Email', 'Doanh nghiệp', 'Mã số thuế (MST)', 'Phần mềm', 'Nhu cầu', 'Ghi chú khách', 'Ghi chú Sale']
      : ['No.', 'Lead ID', 'Created Date', 'Status', 'Full Name', 'Phone', 'Email', 'Company', 'Tax ID (MST)', 'Software', 'Request Type', 'Customer Notes', 'Sales Notes'];

    const headerRow = ws.getRow(4);
    headerRow.values = headers;
    headerRow.height = 24;
    headerRow.eachCell((cell) => {
      cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF16A34A' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      };
    });

    all.forEach((l, idx) => {
      const r = ws.addRow([
        idx + 1,
        l.leadId,
        new Date(l.createdAt).toLocaleString('vi-VN'),
        statusMap[l.status || 'new'] || l.status,
        l.fullName,
        String(l.phone || ''),
        l.email,
        l.company || '',
        String(l.taxCode || ''),
        String(l.product || '').toUpperCase(),
        typeMap[l.requestType] || l.requestType,
        l.notes || '',
        l.internalNote || '',
      ]);
      r.height = 22;
      r.eachCell((cell, colNum) => {
        cell.font = { name: 'Calibri', size: 10.5, color: { argb: 'FF0F172A' } };
        if (colNum === 6 || colNum === 9) cell.numFmt = '@'; // Keep leading zero for Phone & MST
        if (colNum === 1) cell.alignment = { horizontal: 'center', vertical: 'middle' };
        else cell.alignment = { vertical: 'middle', wrapText: true };
        if (idx % 2 === 1) {
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAF9F6' } };
        }
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
          bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
          left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
          right: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        };
      });
    });

    const widths = [6, 18, 20, 18, 22, 16, 26, 24, 16, 14, 18, 28, 28];
    widths.forEach((w, i) => {
      ws.getColumn(i + 1).width = w;
    });
    ws.autoFilter = 'A4:M4';

    const buf = await wb.xlsx.writeBuffer();
    const cmsLog = readCms();
    appendAuditLog(cmsLog, {
      actor: session.name || session.role,
      role: session.role,
      action: 'LEAD_EXPORT',
      target: `${all.length} hồ sơ`,
      detail: `Xuất file Excel (${expLang.toUpperCase()})`,
    });
    writeCms(cmsLog);
    const dateTag = new Date().toISOString().slice(0, 10);
    res.writeHead(200, {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="greends-leads-${dateTag}.xlsx"`,
    });
    return res.end(Buffer.from(buf));
  }

  if (req.method === 'GET' && url.pathname === '/api/leads/export.csv') {
    writeLeads(readLeads());
    const csv = fs.readFileSync(LEADS_CSV);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="greends-leads.csv"',
    });
    return res.end(csv);
  }

  if (req.method === 'POST' && url.pathname === '/api/leads/manual') {
    if (!['admin', 'sale'].includes(session.role)) {
      return sendJson(res, 403, { ok: false, error: 'Vai trò của bạn không có quyền tạo hồ sơ.' });
    }
    try {
      const body = await parseBody(req);
      const fullName = String(body.fullName || '').trim();
      const phone = String(body.phone || '').trim();
      const email = String(body.email || '').trim();
      if (!fullName || fullName.length < 2) {
        return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập Họ và tên khách hàng.' });
      }
      if (!isValidVnPhone(phone)) {
        return sendJson(res, 400, { ok: false, error: 'Số điện thoại không đúng chuẩn Việt Nam.' });
      }
      if (email && !isValidEmail(email)) {
        return sendJson(res, 400, { ok: false, error: 'Địa chỉ Email không hợp lệ.' });
      }
      const now = new Date();
      const leadId = `GDS-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
      const rawProds = Array.isArray(body.products) ? body.products : String(body.product || 'archicad').split(',');
      const products = rawProds.map((s) => String(s || '').trim()).filter(Boolean);
      const lead = {
        leadId,
        createdAt: now.toISOString(),
        status: ['new', 'contacted', 'quoted', 'won', 'closed'].includes(body.status) ? body.status : 'new',
        fullName,
        phone,
        email,
        company: String(body.company || '').trim(),
        taxCode: String(body.taxCode || '').trim(),
        product: products.join(', ') || 'archicad',
        products: products.length ? products : ['archicad'],
        requestType: String(body.requestType || 'quote').trim(),
        notes: String(body.notes || '').trim(),
        internalNote: String(body.internalNote || '').trim(),
        estimatedValue: Number(body.estimatedValue) || 0,
        assignedTo: String(body.assignedTo || '').trim(),
        lostReason: '',
        source: String(body.source || 'manual').trim(),
        customerEmailSent: false,
      };
      const leads = readLeads();
      leads.unshift(lead);
      writeLeads(leads);
      return sendJson(res, 201, { ok: true, lead });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (req.method === 'POST' && url.pathname === '/api/leads/bulk-delete') {
    if (!['admin', 'sale'].includes(session.role)) {
      return sendJson(res, 403, { ok: false, error: 'Không có quyền xóa hồ sơ.' });
    }
    const body = await parseBody(req);
    const leads = readLeads();
    let remaining = leads;
    if (Array.isArray(body.leadIds) && body.leadIds.length > 0) {
      const drop = new Set(body.leadIds.map(String));
      remaining = leads.filter((l) => !drop.has(l.leadId));
    } else if (body.status) {
      remaining = leads.filter((l) => (l.status || 'new') !== String(body.status));
    }
    const deletedCount = leads.length - remaining.length;
    writeLeads(remaining);
    const cmsLog = readCms();
    appendAuditLog(cmsLog, {
      actor: session.name || session.role,
      role: session.role,
      action: 'LEAD_BULK_DELETE',
      target: `${deletedCount} hồ sơ`,
      detail: body.status ? `Dọn hồ sơ trạng thái ${body.status}` : 'Xóa hàng loạt hồ sơ đã chọn',
    });
    writeCms(cmsLog);
    return sendJson(res, 200, { ok: true, deletedCount });
  }

  if (url.pathname.startsWith('/api/leads/') && url.pathname.endsWith('/approve-email') && req.method === 'POST') {
    if (!['admin', 'sale'].includes(session.role)) {
      return sendJson(res, 403, { ok: false, error: 'Vai trò của bạn không có quyền duyệt gửi email khách hàng.' });
    }
    const leadId = decodeURIComponent(url.pathname.replace('/api/leads/', '').replace('/approve-email', ''));
    const leads = readLeads();
    const idx = leads.findIndex((l) => l.leadId === leadId);
    if (idx === -1) return sendJson(res, 404, { ok: false, error: 'Không tìm thấy hồ sơ.' });

    try {
      const cms = readCms();
      await sendCustomerApprovalEmail(leads[idx], cms.settings);
      leads[idx].customerEmailSent = true;
      leads[idx].customerEmailSentAt = new Date().toISOString();
      if ((leads[idx].status || 'new') === 'new') {
        leads[idx].status = 'contacted';
      }
      leads[idx].updatedAt = new Date().toISOString();
      writeLeads(leads);
      appendAuditLog(cms, {
        actor: session.name || session.role,
        role: session.role,
        action: 'LEAD_APPROVE_EMAIL',
        target: leads[idx].leadId,
        detail: `Duyệt & gửi email xác nhận tới ${leads[idx].email}`,
      });
      writeCms(cms);
      return sendJson(res, 200, { ok: true, lead: leads[idx], message: `Đã duyệt và gửi email tới ${leads[idx].email}` });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  if (url.pathname.startsWith('/api/leads/')) {
    const leadId = decodeURIComponent(url.pathname.replace('/api/leads/', ''));
    const leads = readLeads();
    const idx = leads.findIndex((l) => l.leadId === leadId);
    if (idx === -1) return sendJson(res, 404, { ok: false, error: 'Không tìm thấy hồ sơ.' });

    if (req.method === 'PATCH') {
      const body = await parseBody(req);
      const prevStatus = leads[idx].status || 'new';
      const changes = [];
      if (body.status !== undefined && String(body.status) !== prevStatus) {
        leads[idx].status = String(body.status);
        changes.push(`trạng thái ${prevStatus} → ${leads[idx].status}`);
      }
      if (body.internalNote !== undefined) {
        leads[idx].internalNote = String(body.internalNote);
        changes.push('ghi chú nội bộ');
      }
      if (body.priority !== undefined) leads[idx].priority = Number(body.priority) || 0;
      if (body.estimatedValue !== undefined) {
        leads[idx].estimatedValue = Math.max(0, Number(body.estimatedValue) || 0);
        changes.push(`giá trị ${leads[idx].estimatedValue.toLocaleString('vi-VN')} VNĐ`);
      }
      if (body.assignedTo !== undefined) {
        leads[idx].assignedTo = String(body.assignedTo || '').trim();
        changes.push(`phụ trách: ${leads[idx].assignedTo || 'Chưa gán'}`);
      }
      if (body.lostReason !== undefined) leads[idx].lostReason = String(body.lostReason || '').trim();
      leads[idx].updatedAt = new Date().toISOString();
      writeLeads(leads);
      const cmsLog = readCms();
      appendAuditLog(cmsLog, {
        actor: session.name || session.role,
        role: session.role,
        action: 'LEAD_UPDATE',
        target: leads[idx].leadId,
        detail: `Cập nhật hồ sơ ${leads[idx].fullName}${changes.length ? ' (' + changes.join(', ') + ')' : ''}`,
      });
      writeCms(cmsLog);
      return sendJson(res, 200, { ok: true, lead: leads[idx] });
    }

    if (req.method === 'DELETE') {
      const removed = leads[idx];
      leads.splice(idx, 1);
      writeLeads(leads);
      const cmsLog = readCms();
      appendAuditLog(cmsLog, {
        actor: session.name || session.role,
        role: session.role,
        action: 'LEAD_DELETE',
        target: removed.leadId,
        detail: `Xóa hồ sơ khách ${removed.fullName}`,
      });
      writeCms(cmsLog);
      return sendJson(res, 200, { ok: true });
    }
  }

  // CMS Endpoints (Banner, Products, Posts, 301 Redirects, Settings)
  if (req.method === 'GET' && url.pathname === '/api/cms') {
    const cms = readCms();
    const wpNewsStats = getWpNewsStats();
    const rawSet = cms.settings || {};
    const { smtpPass, telegramEnabled, telegramBotToken, telegramChatId, webhookUrl, ...baseSettings } = rawSet;
    const maskedSettings = {
      ...baseSettings,
      hasSmtpPassword: !!(smtpPass || process.env.SMTP_PASS),
    };
    if (session.role !== 'admin') {
      const safeStaff = (cms.staffAccounts || []).map(({ password, ...u }) => u);
      return sendJson(res, 200, {
        ok: true,
        cms: { ...cms, settings: maskedSettings, staffAccounts: safeStaff, auditLogs: [], wpNewsStats },
        role: session.role,
      });
    }
    return sendJson(res, 200, { ok: true, cms: { ...cms, settings: maskedSettings, wpNewsStats }, role: session.role });
  }

  if (req.method === 'PUT' && url.pathname === '/api/cms/translations') {
    const body = await parseBody(req);
    const cms = readCms();
    const cur = cms.siteTranslations || DEFAULT_CMS.siteTranslations;
    cms.siteTranslations = {
      home: { ...(cur.home || {}), ...(body.home || {}) },
      services: { ...(cur.services || {}), ...(body.services || {}) },
      aboutFaq: { ...(cur.aboutFaq || {}), ...(body.aboutFaq || {}) },
      navFooter: { ...(cur.navFooter || {}), ...(body.navFooter || {}) },
    };
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'TRANSLATIONS_UPDATE',
      target: 'Nội dung tĩnh VI/EN',
      detail: 'Cập nhật từ điển nội dung song ngữ toàn trang',
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true, siteTranslations: cms.siteTranslations });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/translate-vi-en') {
    const body = await parseBody(req);
    const fields = body.fields && typeof body.fields === 'object' ? body.fields : {};
    const translated = {};
    for (const [k, rawText] of Object.entries(fields)) {
      const src = String(rawText || '').trim();
      if (!src) {
        translated[k] = '';
        continue;
      }
      try {
        const gtUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=en&dt=t&q=${encodeURIComponent(src)}`;
        const gtRes = await fetch(gtUrl);
        if (gtRes.ok) {
          const data = await gtRes.json();
          const joined = Array.isArray(data?.[0]) ? data[0].map((seg) => seg?.[0] || '').join('') : '';
          translated[k] = joined || src;
        } else {
          translated[k] = src;
        }
      } catch {
        translated[k] = src;
      }
    }
    return sendJson(res, 200, { ok: true, translated });
  }

  if (req.method === 'PUT' && url.pathname === '/api/cms/banner') {
    const body = await parseBody(req);
    const cms = readCms();
    cms.promoBanner = { ...cms.promoBanner, ...body };
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'BANNER_UPDATE',
      target: 'Top Banner',
      detail: `Cập nhật Top Banner: ${String(cms.promoBanner.textVi || cms.promoBanner.textEn || '').slice(0, 60)}`,
    });
    writeCms(cms);
    syncSitePromoMysql('top_banner', cms.promoBanner).catch(() => {});
    return sendJson(res, 200, { ok: true, promoBanner: cms.promoBanner });
  }

  if (req.method === 'PUT' && url.pathname === '/api/cms/home-promo') {
    const body = await parseBody(req);
    const cms = readCms();
    cms.homePromo = {
      ...DEFAULT_CMS.homePromo,
      ...(cms.homePromo || {}),
      enabled: body.enabled !== undefined ? Boolean(body.enabled) : Boolean(cms.homePromo?.enabled ?? true),
      tagVi: body.tagVi !== undefined ? String(body.tagVi).trim() : (cms.homePromo?.tagVi || ''),
      tagEn: body.tagEn !== undefined ? String(body.tagEn).trim() : (cms.homePromo?.tagEn || ''),
      titleVi: body.titleVi !== undefined ? String(body.titleVi).trim() : (cms.homePromo?.titleVi || ''),
      titleEn: body.titleEn !== undefined ? String(body.titleEn).trim() : (cms.homePromo?.titleEn || ''),
      descVi: body.descVi !== undefined ? String(body.descVi).trim() : (cms.homePromo?.descVi || ''),
      descEn: body.descEn !== undefined ? String(body.descEn).trim() : (cms.homePromo?.descEn || ''),
      ctaVi: body.ctaVi !== undefined ? String(body.ctaVi).trim() : (cms.homePromo?.ctaVi || ''),
      ctaEn: body.ctaEn !== undefined ? String(body.ctaEn).trim() : (cms.homePromo?.ctaEn || ''),
      link: body.link !== undefined ? String(body.link).trim() : (cms.homePromo?.link || ''),
      image: body.image !== undefined ? String(body.image).trim() : (cms.homePromo?.image || ''),
    };
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'HOME_PROMO_UPDATE',
      target: 'Home Pinned Promo',
      detail: `${cms.homePromo.enabled ? 'Bật' : 'Tắt'} Promo Trang chủ: ${String(cms.homePromo.titleVi || '').slice(0, 60)}`,
    });
    writeCms(cms);
    syncSitePromoMysql('home_promo', cms.homePromo).catch(() => {});
    return sendJson(res, 200, { ok: true, homePromo: cms.homePromo });
  }

  if (req.method === 'GET' && url.pathname === '/api/cms/partner-logos') {
    const cms = readCms();
    const cat = url.searchParams.get('category');
    const list = (cms.partnerLogos || [])
      .filter((l) => !cat || l.category === cat)
      .sort((a, b) => Number(a.display_order || 99) - Number(b.display_order || 99));
    return sendJson(res, 200, { ok: true, logos: list });
  }

  // Paginated unified Posts API (merges custom CMS posts + 458+ WordPress archive posts)
  if (req.method === 'GET' && url.pathname === '/api/cms/all-posts') {
    const cms = readCms();
    const page = Math.max(1, Number(url.searchParams.get('page') || 1));
    const limit = Math.min(50, Math.max(5, Number(url.searchParams.get('limit') || 20)));
    const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
    const catFilter = String(url.searchParams.get('category') || 'all');
    const statusFilter = String(url.searchParams.get('status') || 'all');
    const hiddenWp = new Set(cms.hiddenWpSlugs || []);
    const customPosts = (cms.customPosts || []).map((p) => ({
      ...p,
      source: 'cms',
      hasEn: !!(p.titleEn && p.contentEn && String(p.contentEn).replace(/<[^>]+>/g, '').trim()),
      sortDate: p.publishedDate || String(p.createdAt || '').slice(0, 10) || '2026-01-01',
    }));
    const customSlugSet = new Set(customPosts.map((p) => p.slug));

    let wpMerged = [];
    try {
      if (fs.existsSync(WP_NEWS_INDEX)) {
        const rawArr = JSON.parse(fs.readFileSync(WP_NEWS_INDEX, 'utf8'));
        const enBySlug = new Map();
        const enById = new Map();
        for (const item of rawArr) {
          if (item.lang === 'en') {
            if (item.slug) enBySlug.set(item.slug, item);
            if (item.id) enById.set(String(item.id), item);
          }
        }
        const seenSlug = new Set();
        for (const item of rawArr) {
          if (item.lang !== 'vi') continue;
          if (!item.slug || seenSlug.has(item.slug) || customSlugSet.has(item.slug) || hiddenWp.has(item.slug)) continue;
          seenSlug.add(item.slug);
          const enMatch = enBySlug.get(item.slug) || enById.get(String(item.id));
          wpMerged.push({
            id: `wp-${item.id || item.slug}`,
            slug: item.slug,
            titleVi: item.title || '',
            titleEn: enMatch?.title || '',
            excerptVi: item.excerpt || '',
            excerptEn: enMatch?.excerpt || '',
            category: (Array.isArray(item.categories) && item.categories[0]) || 'Tin tức',
            image: item.image || '/images/wp/archicad-hero.jpg',
            publishedDate: item.date || '2025-01-01',
            createdAt: item.date || '2025-01-01',
            status: 'published',
            featured: false,
            source: 'wp',
            hasEn: Boolean(enMatch),
            sortDate: item.date || '2025-01-01',
          });
        }
      }
    } catch {
      wpMerged = [];
    }

    const combined = [...customPosts, ...wpMerged].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return String(b.sortDate || '').localeCompare(String(a.sortDate || ''));
    });

    const filtered = combined.filter((p) => {
      if (catFilter !== 'all' && String(p.category || '').toLowerCase() !== catFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && (p.status || 'published') !== statusFilter) return false;
      if (q && !`${p.titleVi || ''} ${p.titleEn || ''} ${p.slug || ''} ${p.category || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const total = filtered.length;
    const totalAll = combined.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const items = filtered.slice((safePage - 1) * limit, safePage * limit);
    return sendJson(res, 200, { ok: true, items, total, totalAll, page: safePage, limit, totalPages });
  }

  // Delete / hide a WordPress archive post from Admin
  if (req.method === 'DELETE' && url.pathname.startsWith('/api/cms/wp-posts/')) {
    const slug = decodeURIComponent(url.pathname.replace('/api/cms/wp-posts/', ''));
    const cms = readCms();
    cms.hiddenWpSlugs = Array.from(new Set([...(cms.hiddenWpSlugs || []), slug]));
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'POST_DELETE',
      target: slug,
      detail: `Ẩn/xóa bài viết archive: ${slug}`,
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/partner-logos') {
    const body = await parseBody(req);
    const name = String(body.name || '').trim();
    const logoUrl = String(body.logo_url || '').trim();
    const category = body.category === 'software_partner' ? 'software_partner' : 'enterprise_client';
    if (!name || !logoUrl) {
      return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập Tên đơn vị và tải lên Ảnh logo.' });
    }
    const cms = readCms();
    const sameCat = (cms.partnerLogos || []).filter((l) => l.category === category);
    const nextOrder = body.display_order !== undefined && body.display_order !== ''
      ? Number(body.display_order)
      : sameCat.length + 1;
    const item = {
      id: `logo-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      name,
      category,
      logo_url: logoUrl,
      website_url: String(body.website_url || '').trim(),
      display_order: Number.isFinite(nextOrder) ? nextOrder : sameCat.length + 1,
      is_active: body.is_active !== false,
      created_at: new Date().toISOString(),
    };
    cms.partnerLogos = [...(cms.partnerLogos || []), item];
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PARTNER_LOGO_CREATE',
      target: name,
      detail: `Thêm logo ${category === 'software_partner' ? 'Đối tác phần mềm' : 'Khách hàng DN'}: ${name}`,
    });
    writeCms(cms);
    syncPartnerLogoMysql(item).catch(() => {});
    return sendJson(res, 201, { ok: true, logo: item });
  }

  if (req.method === 'PATCH' && url.pathname.startsWith('/api/cms/partner-logos/')) {
    const id = decodeURIComponent(url.pathname.replace('/api/cms/partner-logos/', ''));
    const body = await parseBody(req);
    const cms = readCms();
    const list = cms.partnerLogos || [];
    const idx = list.findIndex((l) => String(l.id) === String(id));
    if (idx < 0) return sendJson(res, 404, { ok: false, error: 'Không tìm thấy logo.' });
    const prev = list[idx];
    const updated = {
      ...prev,
      name: body.name !== undefined ? String(body.name).trim() || prev.name : prev.name,
      category: body.category === 'software_partner' || body.category === 'enterprise_client' ? body.category : prev.category,
      logo_url: body.logo_url !== undefined ? String(body.logo_url).trim() || prev.logo_url : prev.logo_url,
      website_url: body.website_url !== undefined ? String(body.website_url).trim() : prev.website_url,
      display_order: body.display_order !== undefined && body.display_order !== '' ? Number(body.display_order) : prev.display_order,
      is_active: body.is_active !== undefined ? Boolean(body.is_active) : prev.is_active,
    };
    list[idx] = updated;
    cms.partnerLogos = list;
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PARTNER_LOGO_UPDATE',
      target: updated.name,
      detail: `Cập nhật logo ${updated.name} (thứ tự ${updated.display_order}, ${updated.is_active ? 'Hiển thị' : 'Ẩn'})`,
    });
    writeCms(cms);
    syncPartnerLogoMysql(updated).catch(() => {});
    return sendJson(res, 200, { ok: true, logo: updated });
  }

  if (req.method === 'DELETE' && url.pathname.startsWith('/api/cms/partner-logos/')) {
    const id = decodeURIComponent(url.pathname.replace('/api/cms/partner-logos/', ''));
    const cms = readCms();
    const target = (cms.partnerLogos || []).find((l) => String(l.id) === String(id));
    cms.partnerLogos = (cms.partnerLogos || []).filter((l) => String(l.id) !== String(id));
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PARTNER_LOGO_DELETE',
      target: target?.name || id,
      detail: `Xóa logo ${target?.name || id}`,
    });
    writeCms(cms);
    deletePartnerLogoMysql(id).catch(() => {});
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/upload') {
    let body;
    try {
      body = await parseBody(req, 7_500_000);
    } catch (err) {
      return sendJson(res, 413, { ok: false, error: 'Ảnh vượt quá dung lượng cho phép (tối đa 5MB/ảnh).' });
    }
    const dataUrl = String(body.dataUrl || '');
    const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif|avif|svg\+xml);base64,(.+)$/i);
    if (!m) {
      return sendJson(res, 400, { ok: false, error: 'Chỉ hỗ trợ ảnh PNG, JPG, WEBP, GIF, AVIF hoặc SVG.' });
    }
    const ext = m[1].toLowerCase().replace('svg+xml', 'svg').replace('jpeg', 'jpg');
    let fileBuf = Buffer.from(m[2], 'base64');
    if (fileBuf.length > 5 * 1024 * 1024) {
      return sendJson(res, 413, { ok: false, error: 'Ảnh vượt quá 5MB sau khi giải mã. Vui lòng nén ảnh trước khi tải lên.' });
    }
    if (ext === 'svg') {
      const cleanedSvg = sanitizeSvgContent(fileBuf.toString('utf8'));
      fileBuf = Buffer.from(cleanedSvg, 'utf8');
    }
    const safeName = `${slugify(body.name || 'img') || 'img'}-${Date.now()}.${ext}`;
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    fs.writeFileSync(path.join(UPLOADS_DIR, safeName), fileBuf);
    return sendJson(res, 201, { ok: true, url: `/images/uploads/${safeName}` });
  }

function extractYoutubeId(input) {
  const s = String(input || '').trim();
  if (!s) return '';
  const m = s.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  return s;
}

  if (req.method === 'POST' && url.pathname === '/api/cms/products') {
    const body = await parseBody(req);
    const name = String(body.name || '').trim();
    if (!name) return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập tên phần mềm.' });
    const slug = slugify(body.slug || name);
    const cms = readCms();
    const gallery = Array.isArray(body.gallery) ? body.gallery.filter(Boolean) : [];
    const licenseOptions = Array.isArray(body.licenseOptions)
      ? body.licenseOptions.filter(Boolean)
      : String(body.licenseOptions || 'Standard, Enterprise')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const formats = Array.isArray(body.formats)
      ? body.formats.filter(Boolean)
      : String(body.formats || 'IFC, DWG, PDF')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const benefitsVi = Array.isArray(body.benefitsVi)
      ? body.benefitsVi.filter((b) => b && b.title)
      : [];
    const benefitsEn = Array.isArray(body.benefitsEn)
      ? body.benefitsEn.filter((b) => b && b.title)
      : [];
    const featureTabsVi = Array.isArray(body.featureTabsVi)
      ? body.featureTabsVi.filter((t) => t && t.label)
      : [];
    const featureTabsEn = Array.isArray(body.featureTabsEn)
      ? body.featureTabsEn.filter((t) => t && t.label)
      : [];

    const prod = {
      slug,
      name,
      version: String(body.version || '').trim(),
      sortOrder: Number(body.sortOrder) || 10,
      vendor: String(body.vendor || 'GreenDS Partner').trim(),
      group: String(body.group || 'bim-cad-cde').trim(),
      badgeVi: String(body.badgeVi || '').trim(),
      badgeEn: String(body.badgeEn || body.badgeVi || '').trim(),
      taglineVi: String(body.taglineVi || `${name} — Giải pháp bản quyền chính hãng`).trim(),
      taglineEn: String(body.taglineEn || `${name} — Authorized AEC Software`).trim(),
      summaryVi: String(body.summaryVi || `Giải pháp ${name} được phân phối và hỗ trợ kỹ thuật chính hãng bởi GreenDS tại Việt Nam.`).trim(),
      summaryEn: String(body.summaryEn || `${name} is distributed and supported by GreenDS in Vietnam.`).trim(),
      videoId: extractYoutubeId(body.videoId) || 'jZWYhCUy5-I',
      trialUrl: String(body.trialUrl || '/bao-gia').trim(),
      logo: String(body.logo || '').trim(),
      heroImg: String(body.heroImg || gallery[0] || '/images/wp/archicad-hero.jpg').trim(),
      gallery,
      licenseOptions: licenseOptions.length ? licenseOptions : ['Standard', 'Enterprise'],
      formats: formats.length ? formats : ['IFC', 'DWG', 'PDF'],
      platforms: Array.isArray(body.platforms) ? body.platforms : ['windows'],
      hasBeforeAfter: !!body.hasBeforeAfter,
      beforeImage: String(body.beforeImage || '').trim(),
      afterImage: String(body.afterImage || '').trim(),
      ...(benefitsVi.length ? { benefitsVi } : {}),
      ...(benefitsEn.length ? { benefitsEn } : {}),
      ...(featureTabsVi.length ? { featureTabsVi } : {}),
      ...(featureTabsEn.length ? { featureTabsEn } : {}),
      isCustom: true,
      createdAt: new Date().toISOString(),
    };
    cms.customProducts = [prod, ...(cms.customProducts || []).filter((p) => p.slug !== slug)];
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PRODUCT_CREATE',
      target: slug,
      detail: `Thêm phần mềm mới: ${name}`,
    });
    writeCms(cms);
    return sendJson(res, 201, { ok: true, product: prod });
  }

  if (req.method === 'DELETE' && url.pathname.startsWith('/api/cms/products/')) {
    const slug = decodeURIComponent(url.pathname.replace('/api/cms/products/', ''));
    const cms = readCms();
    cms.customProducts = (cms.customProducts || []).filter((p) => p.slug !== slug);
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PRODUCT_DELETE',
      target: slug,
      detail: `Xóa phần mềm tùy chỉnh: ${slug}`,
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'PUT' && url.pathname.startsWith('/api/cms/products/')) {
    const slug = decodeURIComponent(url.pathname.replace('/api/cms/products/', ''));
    const body = await parseBody(req);
    if (body.videoId !== undefined) body.videoId = extractYoutubeId(body.videoId);
    if (typeof body.licenseOptions === 'string') {
      body.licenseOptions = body.licenseOptions.split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof body.formats === 'string') {
      body.formats = body.formats.split(',').map((s) => s.trim()).filter(Boolean);
    }
    const cms = readCms();
    cms.productOverrides[slug] = { ...(cms.productOverrides[slug] || {}), ...body };
    const customIdx = (cms.customProducts || []).findIndex((p) => p.slug === slug);
    if (customIdx >= 0) {
      cms.customProducts[customIdx] = { ...cms.customProducts[customIdx], ...body, slug };
    }
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'PRODUCT_UPDATE',
      target: slug,
      detail: `Cập nhật thông tin sản phẩm ${body.name || slug}`,
    });
    writeCms(cms);
    syncProductOverrideMysql(slug, cms.productOverrides[slug]).catch(() => {});
    return sendJson(res, 200, { ok: true, override: cms.productOverrides[slug] });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/posts') {
    const body = await parseBody(req);
    const cms = readCms();
    const baseSlug = slugify(body.slug || body.titleVi || body.titleEn) || 'tin-tuc';
    const gallery = Array.isArray(body.gallery) ? body.gallery.filter(Boolean) : [];
    const existingIdx = body.id ? (cms.customPosts || []).findIndex((p) => p.id === body.id) : -1;
    const rawCat = String(body.category || 'Tin tức').trim();
    const normCat = /^solibri model checker$/i.test(rawCat)
      ? 'Solibri'
      : /^archicad$/i.test(rawCat)
      ? 'Archicad'
      : /^đào tạo$/i.test(rawCat)
      ? 'Đào tạo'
      : /^tin tức$/i.test(rawCat)
      ? 'Tin tức'
      : rawCat;
    const isFeatured = !!body.featured;
    const rawDate = String(body.publishedDate || '').trim();
    const publishedDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? rawDate
      : existingIdx >= 0
      ? cms.customPosts[existingIdx].publishedDate || String(cms.customPosts[existingIdx].createdAt || '').slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    if (isFeatured) {
      cms.customPosts = (cms.customPosts || []).map((p) => ({ ...p, featured: false }));
    }

    const post = {
      id: existingIdx >= 0 ? cms.customPosts[existingIdx].id : `post-${Date.now()}`,
      slug: body.slug ? slugify(body.slug) : existingIdx >= 0 ? cms.customPosts[existingIdx].slug : `${baseSlug}-${Date.now().toString().slice(-5)}`,
      titleVi: String(body.titleVi || '').trim(),
      titleEn: String(body.titleEn || '').trim(),
      category: normCat,
      status: body.status === 'draft' ? 'draft' : 'published',
      featured: isFeatured,
      publishedDate,
      externalUrl: String(body.externalUrl || '').trim(),
      excerptVi: String(body.excerptVi || '').trim(),
      excerptEn: String(body.excerptEn || '').trim(),
      contentVi: sanitizeHtmlBasic(body.contentVi || ''),
      contentEn: sanitizeHtmlBasic(body.contentEn || ''),
      image: String(body.image || gallery[0] || '/images/wp/archicad-hero.jpg').trim(),
      gallery,
      createdAt: existingIdx >= 0 ? cms.customPosts[existingIdx].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (existingIdx >= 0) {
      cms.customPosts[existingIdx] = post;
    } else {
      cms.customPosts.unshift(post);
    }
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: existingIdx >= 0 ? 'POST_UPDATE' : 'POST_CREATE',
      target: post.slug,
      detail: `${existingIdx >= 0 ? 'Cập nhật' : 'Đăng'} bài viết${post.featured ? ' (Nổi bật)' : ''}: ${post.titleVi || post.titleEn}`,
    });
    writeCms(cms);
    return sendJson(res, existingIdx >= 0 ? 200 : 201, { ok: true, post });
  }

  if (req.method === 'PATCH' && url.pathname.startsWith('/api/cms/posts/') && url.pathname.endsWith('/featured')) {
    const id = decodeURIComponent(url.pathname.replace('/api/cms/posts/', '').replace('/featured', ''));
    const body = await parseBody(req);
    const cms = readCms();
    const idx = (cms.customPosts || []).findIndex((p) => p.id === id);
    if (idx === -1) return sendJson(res, 404, { ok: false, error: 'Không tìm thấy bài viết.' });
    const nextFeatured = body.featured !== undefined ? !!body.featured : !cms.customPosts[idx].featured;
    cms.customPosts = cms.customPosts.map((p, i) => ({
      ...p,
      featured: i === idx ? nextFeatured : nextFeatured ? false : !!p.featured,
    }));
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'POST_UPDATE',
      target: cms.customPosts[idx].slug,
      detail: `${nextFeatured ? 'Ghim' : 'Bỏ ghim'} bài viết nổi bật: ${cms.customPosts[idx].titleVi || cms.customPosts[idx].titleEn}`,
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true, post: cms.customPosts[idx] });
  }

  if (req.method === 'DELETE' && url.pathname.startsWith('/api/cms/posts/')) {
    const id = decodeURIComponent(url.pathname.replace('/api/cms/posts/', ''));
    const cms = readCms();
    const removedPost = (cms.customPosts || []).find((p) => p.id === id);
    cms.customPosts = cms.customPosts.filter((p) => p.id !== id);
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'POST_DELETE',
      target: removedPost?.slug || id,
      detail: `Xóa bài viết: ${removedPost?.titleVi || id}`,
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/redirects') {
    const body = await parseBody(req);
    const cms = readCms();
    const fromNorm = normalizeRedirectPath(body.from);
    const toNorm = normalizeRedirectPath(body.to);
    if (!fromNorm || !toNorm) {
      return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập đầy đủ URL cũ và URL mới.' });
    }
    if (wouldCreateRedirectLoop(cms.redirects301 || [], fromNorm, toNorm)) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Phát hiện vòng lặp chuyển hướng (A → A hoặc A → B → A). Vui lòng kiểm tra lại.',
      });
    }
    const rule = {
      id: `r-${Date.now()}`,
      from: fromNorm,
      to: toNorm,
    };
    cms.redirects301 = [rule, ...(cms.redirects301 || []).filter((r) => normalizeRedirectPath(r.from) !== fromNorm)];
    writeCms(cms);
    return sendJson(res, 201, { ok: true, rule });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/redirects/import') {
    const body = await parseBody(req);
    const cms = readCms();
    const existing = Array.isArray(cms.redirects301) ? [...cms.redirects301] : [];
    const incomingRows = Array.isArray(body.rows) ? body.rows : [];
    let addedCount = 0;
    let skippedCount = 0;

    for (const row of incomingRows) {
      const fromNorm = normalizeRedirectPath(row.from);
      const toNorm = normalizeRedirectPath(row.to);
      if (!fromNorm || !toNorm || wouldCreateRedirectLoop(existing, fromNorm, toNorm)) {
        skippedCount++;
        continue;
      }
      const rule = { id: `r-${Date.now()}-${addedCount}`, from: fromNorm, to: toNorm };
      const idx = existing.findIndex((r) => normalizeRedirectPath(r.from) === fromNorm);
      if (idx >= 0) existing[idx] = rule;
      else existing.unshift(rule);
      addedCount++;
    }
    cms.redirects301 = existing;
    writeCms(cms);
    return sendJson(res, 200, { ok: true, addedCount, skippedCount });
  }

  if (req.method === 'DELETE' && url.pathname.startsWith('/api/cms/redirects/')) {
    const id = decodeURIComponent(url.pathname.replace('/api/cms/redirects/', ''));
    const cms = readCms();
    cms.redirects301 = cms.redirects301.filter((r) => r.id !== id);
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'PUT' && url.pathname === '/api/cms/settings') {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền cấu hình Email SMTP, Zalo OA & Hotline.' });
    }
    const body = await parseBody(req);
    const cms = readCms();
    const cur = cms.settings || {};

    const rawSmtpPass = String(body.smtpPass || '').trim();
    const isMaskedSmtp = !rawSmtpPass || /^[•*●]+$/.test(rawSmtpPass);
    const nextSmtpPass = isMaskedSmtp
      ? cur.smtpPass || ''
      : encryptSecret(rawSmtpPass);

    cms.settings = {
      zaloOaId: body.zaloOaId !== undefined ? String(body.zaloOaId).trim() : cur.zaloOaId,
      hotline: body.hotline !== undefined ? String(body.hotline).trim() : cur.hotline,
      notifyEmail: body.notifyEmail !== undefined ? String(body.notifyEmail).trim() : cur.notifyEmail,
      smtpEnabled: body.smtpEnabled !== undefined ? !!body.smtpEnabled : cur.smtpEnabled,
      smtpHost: body.smtpHost !== undefined ? String(body.smtpHost).trim() : cur.smtpHost,
      smtpPort: body.smtpPort !== undefined ? Number(body.smtpPort || 465) : cur.smtpPort,
      smtpUser: body.smtpUser !== undefined ? String(body.smtpUser).trim() : cur.smtpUser,
      smtpPass: nextSmtpPass,
    };
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'SETTINGS_UPDATE',
      target: 'Email SMTP / Zalo OA / Hotline',
      detail: 'Cập nhật cấu hình kênh thông báo Email & Zalo OA (AES-256)',
    });
    writeCms(cms);
    const { smtpPass, ...safeOut } = cms.settings;
    return sendJson(res, 200, {
      ok: true,
      settings: {
        ...safeOut,
        hasSmtpPassword: !!(smtpPass || process.env.SMTP_PASS),
      },
    });
  }

  if (req.method === 'POST' && url.pathname === '/api/cms/test-email') {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền kiểm tra kết nối SMTP.' });
    }
    try {
      const body = await parseBody(req);
      const cms = readCms();
      const s = cms.settings || {};
      const smtpPass = decryptSecret(s.smtpPass) || process.env.SMTP_PASS || '';
      const to = String(body.to || s.notifyEmail || s.smtpUser).trim();
      const port = Number(s.smtpPort || 465);
      const transporter = nodemailer.createTransport({
        host: s.smtpHost,
        port,
        secure: port === 465,
        auth: { user: s.smtpUser, pass: smtpPass },
        tls: { rejectUnauthorized: false },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
      });
      await transporter.sendMail({
        from: `"GreenDS Admin" <${s.smtpUser}>`,
        to,
        subject: '[GreenDS] Test gửi Email tự động thành công',
        text: `Hệ thống website GreenDS đã kết nối thành công với Host Mail ${s.smtpHost} (${s.smtpUser}).`,
      });
      return sendJson(res, 200, { ok: true, message: `Đã gửi email thử nghiệm tới ${to}` });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // Change own password (e.g. mandatory first login change)
  if (req.method === 'POST' && url.pathname === '/api/admin/change-password') {
    const body = await parseBody(req);
    const newPwd = String(body.newPassword || '').trim();
    if (newPwd.length < 6) {
      return sendJson(res, 400, { ok: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
    }
    const cms = readCms();
    const list = Array.isArray(cms.staffAccounts) ? [...cms.staffAccounts] : [];
    const idx = list.findIndex((u) => u.id === session.userId);
    if (idx === -1) {
      return sendJson(res, 404, { ok: false, error: 'Không tìm thấy tài khoản hiện tại.' });
    }
    list[idx] = { ...list[idx], password: newPwd, mustChangePassword: false };
    cms.staffAccounts = list;
    appendAuditLog(cms, {
      actor: session.name || list[idx].name,
      role: session.role,
      action: 'CHANGE_PASSWORD',
      target: list[idx].email || list[idx].name,
      detail: 'Tự đổi mật khẩu cá nhân',
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  // Staff & Role Management (Admin only)
  if (req.method === 'GET' && url.pathname === '/api/admin/users') {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền xem danh sách nhân sự.' });
    }
    const cms = readCms();
    const users = (cms.staffAccounts || []).map(({ password, ...u }) => ({ ...u, hasCustomPassword: !!password }));
    return sendJson(res, 200, { ok: true, users, currentUserId: session.userId });
  }

  if (req.method === 'POST' && url.pathname === '/api/admin/users') {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền phân quyền nhân sự.' });
    }
    const body = await parseBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const role = ['admin', 'sale', 'marketing'].includes(body.role) ? body.role : 'sale';
    if (!name) return sendJson(res, 400, { ok: false, error: 'Vui lòng nhập họ tên nhân sự.' });

    const cms = readCms();
    const list = Array.isArray(cms.staffAccounts) ? [...cms.staffAccounts] : [];
    const existingIdx = body.id ? list.findIndex((u) => u.id === body.id) : -1;
    const existing = existingIdx >= 0 ? list[existingIdx] : null;
    const nextActive = body.active !== false;

    if (existing) {
      if (session.userId === existing.id && (!nextActive || role !== 'admin')) {
        return sendJson(res, 400, { ok: false, error: 'Không thể tự khóa hoặc hạ quyền tài khoản đang đăng nhập.' });
      }
      const activeAdmins = list.filter((u) => u.role === 'admin' && u.active !== false);
      if (existing.role === 'admin' && activeAdmins.length <= 1 && (!nextActive || role !== 'admin')) {
        return sendJson(res, 400, { ok: false, error: 'Không thể khóa hoặc hạ quyền tài khoản Ban Giám đốc cuối cùng.' });
      }
    }

    const rawPwd = String(body.password || '').trim();
    if (!existing && rawPwd && rawPwd.length < 6) {
      return sendJson(res, 400, { ok: false, error: 'Mật khẩu phải có ít nhất 6 ký tự.' });
    }
    const nextUser = {
      id: existing ? existing.id : `u-${Date.now()}`,
      name,
      email,
      role,
      active: nextActive,
      note: String(body.note || '').trim(),
      password: rawPwd || (existing ? existing.password || '' : ''),
      mustChangePassword: body.mustChangePassword !== undefined ? !!body.mustChangePassword : existing ? !!existing.mustChangePassword : !!rawPwd,
      lastLoginAt: existing?.lastLoginAt || '',
    };
    if (existingIdx >= 0) list[existingIdx] = nextUser;
    else list.unshift(nextUser);
    cms.staffAccounts = list;
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: existing && existing.active !== nextActive ? (nextActive ? 'USER_UNLOCK' : 'USER_LOCK') : 'USER_SAVE',
      target: `${name} (${role})`,
      detail: existing ? (existing.active !== nextActive ? (nextActive ? 'Mở khóa tài khoản' : 'Khóa tài khoản') : 'Cập nhật phân quyền') : 'Tạo tài khoản nhân sự mới',
    });
    writeCms(cms);
    const { password, ...safeUser } = nextUser;
    return sendJson(res, 200, { ok: true, user: { ...safeUser, hasCustomPassword: !!password } });
  }

  if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/users/')) {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền xóa tài khoản.' });
    }
    const id = decodeURIComponent(url.pathname.replace('/api/admin/users/', ''));
    if (session.userId === id) {
      return sendJson(res, 400, { ok: false, error: 'Không thể tự xóa tài khoản đang đăng nhập.' });
    }
    const cms = readCms();
    const list = cms.staffAccounts || [];
    const target = list.find((u) => u.id === id);
    if (!target) return sendJson(res, 404, { ok: false, error: 'Không tìm thấy tài khoản.' });
    if (target.role === 'admin' && list.filter((u) => u.role === 'admin' && u.active !== false).length <= 1) {
      return sendJson(res, 400, { ok: false, error: 'Không thể xóa tài khoản Ban Giám đốc cuối cùng.' });
    }
    cms.staffAccounts = list.filter((u) => u.id !== id);
    appendAuditLog(cms, {
      actor: session.name || session.role,
      role: session.role,
      action: 'USER_DELETE',
      target: `${target.name} (${target.role})`,
      detail: 'Xóa tài khoản nhân sự khỏi hệ thống',
    });
    writeCms(cms);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/audit-logs') {
    if (session.role !== 'admin') {
      return sendJson(res, 403, { ok: false, error: 'Chỉ Ban Giám đốc mới có quyền xem nhật ký bảo mật.' });
    }
    const cms = readCms();
    return sendJson(res, 200, { ok: true, logs: (cms.auditLogs || []).slice(0, 50) });
  }

  return sendJson(res, 404, { ok: false, error: 'Not found' });
  } catch (err) {
    console.error('[GreenDS Server Error]', err);
    if (!res.headersSent) {
      return sendJson(res, 500, {
        ok: false,
        error: IS_PROD ? 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' : err?.message || 'Internal server error',
      });
    }
  }
});

process.on('unhandledRejection', (reason) => {
  console.error('[UnhandledRejection]', reason);
});
process.on('uncaughtException', (err) => {
  console.error('[UncaughtException]', err);
});

server.listen(PORT, HOST, () => {
  console.log(`GreenDS CMS & Admin API listening on http://${HOST}:${PORT} (serveFrontend=${SERVE_FRONTEND})`);
});
