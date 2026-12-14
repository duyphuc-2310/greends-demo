// Shared text & title formatting utilities for News / Tech Blog cards & headers

const PROPER_MAP = {
  bim: 'BIM',
  cad: 'CAD',
  openbim: 'OpenBIM',
  archicad: 'Archicad',
  bimcloud: 'BIMcloud',
  bimx: 'BIMx',
  zwcad: 'ZWCAD',
  zwsoft: 'ZWSOFT',
  geo5: 'GEO5',
  geotec: 'GEOTEC',
  hanoi: 'Hanoi',
  hcmc: 'HCMC',
  'tp.hcm': 'TP.HCM',
  vietnam: 'Vietnam',
  greends: 'GreenDS',
  graphisoft: 'Graphisoft',
  nemetschek: 'Nemetschek',
  chaos: 'Chaos',
  enscape: 'Enscape',
  'v-ray': 'V-Ray',
  vray: 'V-Ray',
  corona: 'Corona',
  veras: 'Veras',
  d5: 'D5',
  solibri: 'Solibri',
  catenda: 'Catenda',
  bluebeam: 'Bluebeam',
  allplan: 'Allplan',
  eptar: 'EPTAR',
  twinmotion: 'Twinmotion',
  lumion: 'Lumion',
  revit: 'Revit',
  autocad: 'AutoCAD',
  autodesk: 'Autodesk',
  sketchup: 'SketchUp',
  rhino: 'Rhino',
  grasshopper: 'Grasshopper',
  cadewa: 'CADEWA',
  ignite: 'IGNITE',
  mep: 'MEP',
  cde: 'CDE',
  iso: 'ISO',
  ai: 'AI',
  '3d': '3D',
  '2d': '2D',
  '4k': '4K',
  vr: 'VR',
  ar: 'AR',
  pdf: 'PDF',
  ifc: 'IFC',
  bcf: 'BCF',
  dwg: 'DWG',
  dxf: 'DXF',
  rvt: 'RVT',
  vat: 'VAT',
  nda: 'NDA',
  htv9: 'HTV9',
  ypp: 'YPP',
  aeco: 'AECO',
  aec: 'AEC',
  vgu: 'VGU',
  uah: 'UAH',
  fpt: 'FPT',
  vibe: 'VIBE',
  egm: 'EGM',
  lod: 'LOD',
  loi: 'LOI',
  fem: 'FEM',
  'qa/qc': 'QA/QC',
  windows: 'Windows',
  macos: 'macOS',
  seminar: 'Seminar',
  webinar: 'Webinar',
  workshop: 'Workshop',
  genesis: 'Genesis',
  europe: 'Europe',
  japan: 'Japan',
  asia: 'Asia',
};

const MULTI_WORD_PROPER = [
  [/\bhà nội\b/gi, 'Hà Nội'],
  [/\bđà nẵng\b/gi, 'Đà Nẵng'],
  [/\bviệt nam\b/gi, 'Việt Nam'],
  [/\btp\.?\s*hcm\b/gi, 'TP.HCM'],
  [/\bnhật bản\b/gi, 'Nhật Bản'],
  [/\bchâu âu\b/gi, 'Châu Âu'],
  [/\bchâu á\b/gi, 'Châu Á'],
  [/\bgeotec hanoi\b/gi, 'GEOTEC Hanoi'],
  [/\bgenesis green living challenge\b/gi, 'Genesis Green Living Challenge'],
  [/\bgraphisoft young professional\b/gi, 'Graphisoft Young Professional'],
  [/\bhội kiến trúc sư\b/gi, 'Hội Kiến trúc sư'],
  [/\bđại học\b/gi, 'Đại học'],
  [/\bcustomer success story\b/gi, 'Customer Success Story'],
  [/\bsmart tools?\b/gi, (m) => (m.endsWith('s') ? 'Smart Tools' : 'Smart Tool')],
];

function capFirst(word) {
  if (!word) return word;
  const match = word.match(/^([\[("“‘'`]*)(.*)$/u);
  if (!match) return word;
  const [, lead, rest] = match;
  if (!rest) return word;
  return lead + rest.charAt(0).toUpperCase() + rest.slice(1);
}

function applyProperToken(token, shouldCapStart) {
  const m = token.match(/^([\[("“‘'`]*)([^\]\)"”’'`,.:;!?]+)([\]\)"”’'`,.:;!?]*)$/u);
  if (!m) return token;
  const [, pre, core, post] = m;
  const lower = core.toLowerCase();
  if (PROPER_MAP[lower]) {
    return pre + PROPER_MAP[lower] + post;
  }
  if (shouldCapStart) {
    return pre + core.charAt(0).toUpperCase() + core.slice(1) + post;
  }
  return pre + core + post;
}

export function formatNewsTitle(raw) {
  let s = String(raw || '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-–—:|•]+/, '')
    .trim();
  if (!s) return '';

  const letters = s.replace(/[^a-zA-ZÀ-ỹ]/g, '');
  const upperCount = (s.match(/[A-ZÀ-Ỹ]/g) || []).length;
  const isAllCaps = letters.length > 6 && upperCount / letters.length > 0.65;

  const words = s.split(' ');
  const alphaWords = words.filter((w) => /[a-zA-ZÀ-ỹ]{2,}/.test(w));
  const titleCasedWords = alphaWords.filter((w) => /^[\["(]?[A-ZÀ-Ỹ]/.test(w));
  const hasViDiacritic = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s);
  const isMechanicalViTitleCase =
    hasViDiacritic && alphaWords.length >= 5 && titleCasedWords.length / alphaWords.length >= 0.65;
  const isLowerStart = /^[\["(]?[a-zà-ỹ]/.test(s);

  const needsNormalization = isAllCaps || isMechanicalViTitleCase || isLowerStart;

  let result;
  if (needsNormalization) {
    const baseWords = (isAllCaps || isMechanicalViTitleCase ? s.toLowerCase() : s).split(' ');
    let capNext = true;
    result = baseWords
      .map((w) => {
        if (/^[\-–—|:]$/.test(w)) {
          capNext = true;
          return w;
        }
        const out = applyProperToken(w, capNext);
        capNext = /[:\]–—!?]$/.test(w);
        return out;
      })
      .join(' ');
  } else {
    // Still fix known brand/acronym casing inside otherwise clean titles
    result = words
      .map((w, idx) => applyProperToken(w, idx === 0))
      .join(' ');
  }

  for (const [regex, replacement] of MULTI_WORD_PROPER) {
    result = result.replace(regex, replacement);
  }

  return capFirst(result);
}

export function cleanPostExcerpt(raw) {
  return String(raw || '')
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/#[a-zA-Z0-9_À-ỹ-]+/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
