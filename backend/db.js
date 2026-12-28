/**
 * Optional Production MySQL 8+ Connection Pool Adapter for GreenDS.
 * Activates automatically when MYSQL_HOST and MYSQL_DATABASE are set in environment.
 * Uses dynamic import('mysql2/promise') so deployments without MySQL keep zero overhead.
 * All queries strictly use parameterized placeholders (?) and avoid SELECT * on posts.
 */

let poolPromise = null;

export function isMysqlConfigured() {
  return Boolean(process.env.MYSQL_HOST && process.env.MYSQL_DATABASE);
}

export async function getMysqlPool() {
  if (!isMysqlConfigured()) return null;
  if (!poolPromise) {
    poolPromise = (async () => {
      try {
        const mysql = await import('mysql2/promise');
        return mysql.createPool({
          host: process.env.MYSQL_HOST,
          port: Number(process.env.MYSQL_PORT || 3306),
          user: process.env.MYSQL_USER || 'root',
          password: process.env.MYSQL_PASSWORD || '',
          database: process.env.MYSQL_DATABASE,
          waitForConnections: true,
          connectionLimit: Number(process.env.MYSQL_POOL_LIMIT || 10),
          queueLimit: 0,
          enableKeepAlive: true,
          keepAliveInitialDelay: 10000,
          charset: 'utf8mb4',
        });
      } catch (err) {
        console.warn('[MySQL] Driver mysql2 not installed or failed to init, falling back to JSON storage:', err.message);
        return null;
      }
    })();
  }
  return poolPromise;
}

export async function pingMysql() {
  const pool = await getMysqlPool();
  if (!pool) return { enabled: false, ok: true };
  try {
    await pool.query('SELECT 1 AS alive');
    return { enabled: true, ok: true };
  } catch (err) {
    return { enabled: true, ok: false, error: err.message };
  }
}

/**
 * Paginated Blog Posts listing — explicitly excludes heavy LONGTEXT `content` column.
 */
export async function queryPostsPaginated({ lang = 'vi', category = '', q = '', page = 1, limit = 9 }) {
  const pool = await getMysqlPool();
  if (!pool) return null;
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 9));
  const safePage = Math.max(1, Number(page) || 1);
  const offset = (safePage - 1) * safeLimit;

  const where = ['lang = ?', "status = 'published'"];
  const params = [lang === 'en' ? 'en' : 'vi'];
  if (category && category !== 'all') {
    where.push('category = ?');
    params.push(category);
  }
  if (q && q.trim()) {
    where.push('(title LIKE ? OR excerpt LIKE ?)');
    const like = `%${q.trim()}%`;
    params.push(like, like);
  }
  const whereSql = where.join(' AND ');

  const [[countRow]] = await pool.query(`SELECT COUNT(*) AS total FROM posts WHERE ${whereSql}`, params);
  const [rows] = await pool.query(
    `SELECT id, slug, lang, status, category, featured, title, excerpt, thumbnail, external_url, published_at
     FROM posts
     WHERE ${whereSql}
     ORDER BY featured DESC, published_at DESC
     LIMIT ? OFFSET ?`,
    [...params, safeLimit, offset]
  );

  return {
    items: rows,
    total: Number(countRow?.total || 0),
    page: safePage,
    limit: safeLimit,
  };
}

/**
 * Parameterized Lead insertion for MySQL production mode.
 */
export async function insertLeadMysql(lead) {
  const pool = await getMysqlPool();
  if (!pool) return false;
  await pool.query(
    `INSERT INTO leads
      (lead_id, full_name, phone, email, company, customer_type, product, request_type, status, notes, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      lead.leadId,
      lead.fullName,
      lead.phone,
      lead.email,
      lead.company || '',
      lead.customerType || 'business',
      lead.product || '',
      lead.requestType || 'quote',
      lead.status || 'new',
      lead.notes || '',
      new Date(lead.createdAt || Date.now()),
    ]
  );
  return true;
}
