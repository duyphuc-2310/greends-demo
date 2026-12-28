-- GreenDS Dynamic CMS Tables (Partner Logos, Product Overrides JSON, Home Pinned Promo)
CREATE TABLE IF NOT EXISTS partner_logos (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  category ENUM('software_partner', 'enterprise_client') NOT NULL DEFAULT 'enterprise_client',
  logo_url VARCHAR(512) NOT NULL,
  website_url VARCHAR(512) DEFAULT '',
  display_order INT NOT NULL DEFAULT 10,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_partner_logos_cat_active_order (category, is_active, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS product_cms_overrides (
  slug VARCHAR(120) PRIMARY KEY,
  payload_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_promos (
  promo_key VARCHAR(64) PRIMARY KEY,
  payload_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
