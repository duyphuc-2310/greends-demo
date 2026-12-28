/**
 * Production HTML sanitizer for CMS & WordPress article HTML.
 * Strips XSS vectors (<script>, event handlers, javascript: URIs, unsafe iframes/objects)
 * while preserving rich formatting tags, tables, images, and trusted video/map embeds.
 */
const ALLOWED_IFRAME_HOSTS = [
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
  'player.vimeo.com',
  'www.google.com',
  'maps.google.com',
];

function isSafeEmbedUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl, 'https://greends.com.vn');
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    return ALLOWED_IFRAME_HOSTS.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function sanitizeCmsHtml(rawHtml) {
  if (!rawHtml) return '';
  let html = String(rawHtml);

  // 1. Remove dangerous executable / container blocks entirely
  html = html.replace(
    /<(script|style|object|embed|applet|form|input|textarea|button|select|meta|link|base)\b[^>]*>[\s\S]*?<\/\1>/gi,
    ''
  );
  html = html.replace(
    /<(script|style|object|embed|applet|form|input|meta|link|base)\b[^>]*\/?>/gi,
    ''
  );

  // 2. Allow only trusted video/map iframes; drop everything else
  html = html.replace(/<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi, (match, attrs) => {
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const src = srcMatch ? (srcMatch[1] || srcMatch[2] || srcMatch[3] || '').trim() : '';
    if (!src || !isSafeEmbedUrl(src)) return '';
    return `<iframe src="${src}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" class="w-full aspect-video rounded-xl border-0 my-4"></iframe>`;
  });

  // 3. Convert WP/Facebook emoji <img> tags to native inline text and strip dead staging images
  html = html.replace(/<img\b[^>]*>/gi, (tag) => {
    const isEmoji =
      /\bclass\s*=\s*["'][^"']*\b(emoji|wp-smiley)\b[^"']*["']/i.test(tag) ||
      /s\.w\.org\/images\/core\/emoji|images\/emoji\.php|twemoji/i.test(tag);
    if (isEmoji) {
      const altMatch = tag.match(/\balt\s*=\s*["']([^"']*)["']/i);
      const glyph = altMatch ? altMatch[1].trim() : '';
      return glyph
        ? `<span class="inline align-text-bottom text-[1.05em] leading-none mx-0.5">${glyph}</span>`
        : '';
    }
    if (/src\s*=\s*["']https?:\/\/(localhost|greends\.chiliweb\.org|doimau\.webthongminh\.info)\b/i.test(tag)) {
      return '';
    }
    // Ensure lazy loading + async decoding on article images
    let cleanImg = tag.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
    if (!/\bloading\s*=/i.test(cleanImg)) {
      cleanImg = cleanImg.replace(/<img\b/i, '<img loading="lazy" decoding="async"');
    }
    return cleanImg;
  });

  // 4. Strip inline event handlers (onclick=, onerror=, onload=, etc.) across all remaining tags
  html = html.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // 5. Neutralize javascript:, vbscript:, and data:text/html URIs in href/src
  html = html.replace(
    /\b(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\2/gi,
    '$1="#"'
  );

  return html;
}
