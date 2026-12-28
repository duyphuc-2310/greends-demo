-- ============================================================================
-- GreenDS Production MySQL Schema & Performance Indexes
-- Charset: utf8mb4 (Full Vietnamese & Emoji Support) · Engine: InnoDB
-- Run safely when migrating from JSON persistence to managed MySQL 8+
-- ============================================================================

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(180) NOT NULL,
  vendor VARCHAR(120) NOT NULL,
  category_group VARCHAR(64) NOT NULL,
  status ENUM('published', 'hidden') NOT NULL DEFAULT 'published',
  sort_order INT NOT NULL DEFAULT 10,
  tagline_vi VARCHAR(255) DEFAULT '',
  tagline_en VARCHAR(255) DEFAULT '',
  summary_vi TEXT,
  summary_en TEXT,
  hero_img VARCHAR(500) DEFAULT '',
  metadata_json JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_products_slug (slug),
  INDEX idx_products_group_status_sort (category_group, status, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(180) NOT NULL,
  lang ENUM('vi', 'en') NOT NULL DEFAULT 'vi',
  status ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  category VARCHAR(100) NOT NULL DEFAULT 'Tin tức',
  featured TINYINT(1) NOT NULL DEFAULT 0,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content LONGTEXT,
  thumbnail VARCHAR(500) DEFAULT '',
  external_url VARCHAR(500) DEFAULT '',
  published_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_posts_slug_lang (slug, lang),
  INDEX idx_posts_list_filter (lang, status, category, published_at DESC),
  INDEX idx_posts_featured_pub (status, featured, published_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Note for API list queries: NEVER use SELECT * on `posts` (excludes heavy LONGTEXT `content`):
-- SELECT id, slug, lang, status, category, featured, title, excerpt, thumbnail, external_url, published_at
-- FROM posts WHERE lang = ? AND status = 'published' ORDER BY featured DESC, published_at DESC LIMIT ? OFFSET ?;

CREATE TABLE IF NOT EXISTS leads (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  lead_id VARCHAR(32) NOT NULL,
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  email VARCHAR(180) NOT NULL,
  company VARCHAR(200) DEFAULT '',
  customer_type ENUM('business', 'individual') NOT NULL DEFAULT 'business',
  product VARCHAR(255) DEFAULT '',
  request_type VARCHAR(64) NOT NULL DEFAULT 'quote',
  status ENUM('new', 'contacted', 'quoted', 'won', 'lost') NOT NULL DEFAULT 'new',
  estimated_value BIGINT UNSIGNED NOT NULL DEFAULT 0,
  assigned_to VARCHAR(120) DEFAULT '',
  lost_reason VARCHAR(255) DEFAULT '',
  notes TEXT,
  internal_note TEXT,
  customer_email_sent TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_leads_lead_id (lead_id),
  INDEX idx_leads_status_created (status, created_at DESC),
  INDEX idx_leads_email (email),
  INDEX idx_leads_request_type (request_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS staff_users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(180) NOT NULL,
  role ENUM('admin', 'sale', 'marketing') NOT NULL DEFAULT 'sale',
  password_hash VARCHAR(255) NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  must_change_password TINYINT(1) NOT NULL DEFAULT 0,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_staff_email (email),
  INDEX idx_staff_role_active (role, active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  actor VARCHAR(160) NOT NULL,
  role VARCHAR(32) NOT NULL,
  action VARCHAR(64) NOT NULL,
  target VARCHAR(200) DEFAULT '',
  detail TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_created (created_at DESC),
  INDEX idx_audit_action (action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
