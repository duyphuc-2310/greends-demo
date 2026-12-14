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
  ['version', 'videoId', 'taglineVi', 'taglineEn', 'summaryVi', 'summaryEn', 'trialUrl', 'heroImg', 'sortOrder', 'beforeImage', 'afterImage'].forEach((key) => {
    if (ov[key] !== undefined && ov[key] !== '') merged[key] = ov[key];
  });
  if (Array.isArray(ov.gallery) && ov.gallery.length > 0) {
    merged.gallery = [...ov.gallery, ...(merged.gallery || [])];
  }
  return merged;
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

// Convert admin-created posts into the same shape as the WordPress news index
export function cmsPostsToNews(cms) {
  return (cms?.customPosts || []).map((p) => {
    const paragraphs = String(p.contentVi || '')
      .split(/\n{2,}|\r?\n/)
      .filter((line) => line.trim())
      .map((line) => `<p>${escapeHtml(line)}</p>`)
      .join('');
    const extraImgs = (Array.isArray(p.gallery) ? p.gallery.slice(1) : [])
      .map((src) => `<p><img src="${src}" alt="${escapeHtml(p.titleVi)}" /></p>`)
      .join('');
    return {
      id: p.id,
      slug: p.slug,
      title: p.titleVi,
      date: String(p.createdAt || '').slice(0, 10),
      categories: [p.category || 'Tin tức'],
      image: p.image || '/images/wp/archicad-hero.jpg',
      excerpt: p.excerptVi || String(p.contentVi || '').slice(0, 160),
      html: paragraphs + extraImgs,
      fromCms: true,
    };
  });
}
