import { useEffect, useState } from 'react';

// Shared live cache for public CMS data managed from Admin Portal (port 4000)
let cache = null;
let pending = null;
let autoSyncAttached = false;
const listeners = new Set();

export function loadCms(force = false) {
  if (pending && !force) return pending;
  pending = fetch(`/api/cms/public?t=${Date.now()}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.ok) {
        cache = data.cms;
        listeners.forEach((fn) => fn(cache));
      }
      return cache;
    })
    .catch(() => null)
    .finally(() => {
      pending = null;
    });
  return pending;
}

function ensureAutoSync() {
  if (autoSyncAttached || typeof window === 'undefined') return;
  autoSyncAttached = true;

  const refresh = () => loadCms(true);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  setInterval(refresh, 15000);
}

export function useCms() {
  const [cms, setCms] = useState(cache);
  useEffect(() => {
    ensureAutoSync();
    listeners.add(setCms);
    loadCms(true);
    return () => listeners.delete(setCms);
  }, []);
  return cms;
}

export function applyProductOverride(product, cms) {
  const ov = cms?.productOverrides?.[product?.slug];
  if (!product || !ov) return product;
  const merged = { ...product };
  [
    'name',
    'vendor',
    'group',
    'version',
    'videoId',
    'taglineVi',
    'taglineEn',
    'summaryVi',
    'summaryEn',
    'trialUrl',
    'logo',
    'heroImg',
    'sortOrder',
    'beforeImage',
    'afterImage',
  ].forEach((key) => {
    if (ov[key] !== undefined && ov[key] !== '') merged[key] = ov[key];
  });
  if (ov.hasBeforeAfter !== undefined) merged.hasBeforeAfter = !!ov.hasBeforeAfter;
  if (ov.systemRequirements && typeof ov.systemRequirements === 'object') {
    const hasAnySr = Object.values(ov.systemRequirements).some((v) => String(v || '').trim());
    if (hasAnySr) merged.systemRequirements = ov.systemRequirements;
  }
  ['platforms', 'licenseOptions', 'formats', 'benefitsVi', 'benefitsEn', 'featureTabsVi', 'featureTabsEn', 'faqs'].forEach((key) => {
    if (Array.isArray(ov[key]) && ov[key].length > 0) merged[key] = ov[key];
  });
  if (Array.isArray(ov.gallery) && ov.gallery.length > 0) {
    merged.gallery = [...ov.gallery, ...(merged.gallery || [])];
  }
  return merged;
}

export function getPartnerLogos(cms, category, fallbackList = []) {
  const raw = cms?.partnerLogos;
  if (!Array.isArray(raw) || raw.length === 0) return fallbackList;
  const filtered = raw
    .filter((l) => l.category === category && l.is_active !== false && l.is_active !== 0 && l.logo_url)
    .sort((a, b) => Number(a.display_order || 99) - Number(b.display_order || 99))
    .map((l) => ({
      id: l.id,
      src: l.logo_url,
      alt: l.name || 'Partner',
      to: l.website_url || '',
    }));
  return filtered.length > 0 ? filtered : fallbackList;
}

export function isProductHidden(slug, cms) {
  return !!cms?.productOverrides?.[slug]?.hidden;
}

export function getMergedProducts(baseProducts, cms) {
  const custom = Array.isArray(cms?.customProducts) ? cms.customProducts : [];
  const customSlugs = new Set(custom.map((p) => p.slug));
  const combined = [...custom, ...baseProducts.filter((p) => !customSlugs.has(p.slug))];
  return combined
    .filter((p) => !isProductHidden(p.slug, cms))
    .map((p, idx) => ({ ...applyProductOverride(p, cms), _baseIdx: idx }))
    .sort((a, b) => {
      const sa = Number(a.sortOrder ?? 99);
      const sb = Number(b.sortOrder ?? 99);
      return sa !== sb ? sa - sb : a._baseIdx - b._baseIdx;
    });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sanitizeRichHtml(raw) {
  return String(raw || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

// Convert admin-created posts into the same shape as the WordPress news index (bilingual VI / EN + Rich HTML)
export function cmsPostsToNews(cms, lang = 'vi') {
  const isEn = lang === 'en';
  return (cms?.customPosts || []).map((p) => {
    const title = (isEn ? p.titleEn : p.titleVi) || p.titleVi || p.titleEn || '';
    const rawContent = String((isEn ? p.contentEn : p.contentVi) || p.contentVi || p.contentEn || '');
    const isHtml = /<(p|h[1-6]|ul|ol|li|strong|em|b|i|a|img|br|div|blockquote)\b/i.test(rawContent);
    const bodyHtml = isHtml
      ? sanitizeRichHtml(rawContent)
      : rawContent
          .split(/\n{2,}|\r?\n/)
          .filter((line) => line.trim())
          .map((line) => `<p>${escapeHtml(line)}</p>`)
          .join('');
    const extraImgs = (Array.isArray(p.gallery) ? p.gallery.slice(1) : [])
      .filter((src) => src && !bodyHtml.includes(src))
      .map((src) => `<p><img src="${src}" alt="${escapeHtml(title)}" /></p>`)
      .join('');
    const plainExcerpt =
      (isEn ? p.excerptEn : p.excerptVi) ||
      p.excerptVi ||
      p.excerptEn ||
      rawContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
    return {
      id: p.id,
      slug: p.slug,
      title,
      date: p.publishedDate || String(p.createdAt || '').slice(0, 10),
      categories: [p.category || (isEn ? 'News' : 'Tin tức')],
      image: p.image || '/images/wp/archicad-hero.jpg',
      excerpt: plainExcerpt,
      html: bodyHtml + extraImgs,
      externalUrl: p.externalUrl || '',
      featured: !!p.featured,
      fromCms: true,
    };
  });
}
