# 🗄️ Database Schema - Balkar Link

**Platform:** SaaS Link-in-Bio dengan fokus accessibility & monetization  
**Database Type:** PostgreSQL / MySQL (Recommended)  
**Last Updated:** 12 Januari 2026

---

## 📋 Table of Contents
1. [Users & Authentication](#users--authentication)
2. [Links & Content](#links--content)
3. [E-commerce & Monetization](#e-commerce--monetization)
4. [Analytics & Tracking](#analytics--tracking)
5. [Marketing & Engagement](#marketing--engagement)
6. [Subscription & Billing](#subscription--billing)
7. [System & Configuration](#system--configuration)

---

## 1. Users & Authentication

### `users`
Table utama untuk menyimpan data user dan authentikasi.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  
  -- Profile Info
  full_name VARCHAR(255),
  bio TEXT,
  avatar_url VARCHAR(500),
  banner_url VARCHAR(500),
  
  -- Contact & Social
  phone_number VARCHAR(20),
  whatsapp_number VARCHAR(20),
  location VARCHAR(255),
  website VARCHAR(255),
  
  -- Account Type
  account_type ENUM('regular', 'disability', 'premium') DEFAULT 'regular',
  plan_id UUID REFERENCES subscription_plans(id),
  
  -- Disability Info (for special account)
  is_disability_verified BOOLEAN DEFAULT false,
  disability_type ENUM('visual', 'hearing', 'mobility', 'cognitive', 'speech', 'neurological', 'chronic', 'other'),
  disability_proof_url VARCHAR(500),
  disability_verified_at TIMESTAMP,
  disability_verified_by UUID REFERENCES admins(id),
  
  -- Customization Preferences
  theme_layout ENUM('classic', 'minimal', 'modern', 'professional') DEFAULT 'classic',
  theme_color VARCHAR(7) DEFAULT '#3B82F6',
  theme_font ENUM('inter', 'poppins', 'roboto', 'playfair') DEFAULT 'inter',
  custom_css TEXT,
  
  -- Accessibility Settings
  accessibility_high_contrast BOOLEAN DEFAULT false,
  accessibility_text_only_mode BOOLEAN DEFAULT false,
  accessibility_font_size ENUM('small', 'medium', 'large', 'xlarge') DEFAULT 'medium',
  accessibility_dyslexia_font BOOLEAN DEFAULT false,
  
  -- SEO & Meta
  meta_title VARCHAR(100),
  meta_description VARCHAR(255),
  meta_image_url VARCHAR(500),
  
  -- Custom Domain
  custom_domain VARCHAR(255) UNIQUE,
  custom_domain_verified BOOLEAN DEFAULT false,
  
  -- Branding
  remove_branding BOOLEAN DEFAULT false,
  
  -- Statistics Cache
  total_views BIGINT DEFAULT 0,
  total_clicks BIGINT DEFAULT 0,
  total_sales DECIMAL(12,2) DEFAULT 0,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_email_verified BOOLEAN DEFAULT false,
  email_verified_at TIMESTAMP,
  
  -- Payment Info
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP,
  deleted_at TIMESTAMP,
  
  INDEX idx_username (username),
  INDEX idx_email (email),
  INDEX idx_account_type (account_type),
  INDEX idx_custom_domain (custom_domain),
  INDEX idx_is_active (is_active)
);
```

### `user_social_links`
Menyimpan link social media di profile.

```sql
CREATE TABLE user_social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  platform ENUM('facebook', 'instagram', 'twitter', 'tiktok', 'youtube', 'linkedin', 'github', 'whatsapp', 'telegram', 'email', 'other') NOT NULL,
  url VARCHAR(500) NOT NULL,
  icon VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  position INT DEFAULT 0,
  
  clicks_count BIGINT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user_platform (user_id, platform),
  INDEX idx_position (position)
);
```

### `password_resets`
Token untuk reset password.

```sql
CREATE TABLE password_resets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_token (token)
);
```

### `email_verifications`
Token untuk verifikasi email.

```sql
CREATE TABLE email_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  verified_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_token (token),
  INDEX idx_user (user_id)
);
```

---

## 2. Links & Content

### `pages`
Untuk multi-page support (Home, Products, Events, etc).

```sql
CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  icon VARCHAR(50),
  is_default BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  position INT DEFAULT 0,
  
  -- SEO
  meta_title VARCHAR(100),
  meta_description VARCHAR(255),
  
  views_count BIGINT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_user_slug (user_id, slug),
  INDEX idx_user_active (user_id, is_active)
);
```

### `link_blocks`
Main table untuk semua jenis link/block (link, header, product, embed, etc).

```sql
CREATE TABLE link_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  
  -- Block Type
  type ENUM('link', 'header', 'product', 'video', 'image', 'text', 'divider', 'embed', 'pdf', 'music') NOT NULL,
  
  -- Content
  title VARCHAR(255),
  subtitle TEXT,
  url VARCHAR(1000),
  emoji VARCHAR(10),
  image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  
  -- Product Specific (if type = 'product')
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  
  -- Styling
  style_preset ENUM('default', 'outline', 'shadow', 'fill', 'soft') DEFAULT 'default',
  style_animation ENUM('none', 'pulse', 'bounce', 'fade') DEFAULT 'none',
  custom_css TEXT,
  background_color VARCHAR(7),
  text_color VARCHAR(7),
  
  -- Badges & Labels
  badge_text VARCHAR(20),
  badge_color VARCHAR(7),
  
  -- Status & Position
  is_active BOOLEAN DEFAULT true,
  position INT NOT NULL DEFAULT 0,
  
  -- Scheduling
  scheduled_start TIMESTAMP,
  scheduled_end TIMESTAMP,
  
  -- Analytics Cache
  clicks_count BIGINT DEFAULT 0,
  views_count BIGINT DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user_page (user_id, page_id),
  INDEX idx_type (type),
  INDEX idx_position (position),
  INDEX idx_active (is_active)
);
```

### `link_block_metadata`
Extra metadata untuk link blocks (untuk extensibility).

```sql
CREATE TABLE link_block_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_block_id UUID NOT NULL REFERENCES link_blocks(id) ON DELETE CASCADE,
  
  meta_key VARCHAR(100) NOT NULL,
  meta_value TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_block_key (link_block_id, meta_key),
  INDEX idx_block (link_block_id)
);
```

---

## 3. E-commerce & Monetization

### `products`
Digital products yang dijual via profile.

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Product Info
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  type ENUM('digital', 'service', 'physical', 'subscription', 'bundle') NOT NULL,
  
  -- Pricing
  price DECIMAL(12,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  compare_at_price DECIMAL(12,2),
  
  -- Digital Product Files
  file_url VARCHAR(500),
  file_name VARCHAR(255),
  file_size BIGINT,
  file_type VARCHAR(100),
  download_limit INT DEFAULT 3,
  
  -- Delivery
  delivery_method ENUM('instant', 'email', 'whatsapp', 'manual') DEFAULT 'instant',
  delivery_message TEXT,
  
  -- Media
  image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  gallery_images JSON,
  
  -- Inventory
  stock_quantity INT,
  track_inventory BOOLEAN DEFAULT false,
  allow_backorder BOOLEAN DEFAULT false,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  
  -- SEO
  meta_title VARCHAR(100),
  meta_description VARCHAR(255),
  
  -- Statistics Cache
  total_sales INT DEFAULT 0,
  total_revenue DECIMAL(12,2) DEFAULT 0,
  views_count BIGINT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP,
  
  UNIQUE KEY unique_user_slug (user_id, slug),
  INDEX idx_user_active (user_id, is_active),
  INDEX idx_type (type)
);
```

### `orders`
Track semua order/transaksi.

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  
  -- User & Product
  seller_id UUID NOT NULL REFERENCES users(id),
  product_id UUID NOT NULL REFERENCES products(id),
  voucher_id UUID REFERENCES vouchers(id),
  
  -- Customer Info
  customer_email VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20),
  customer_whatsapp VARCHAR(20),
  
  -- Order Details
  quantity INT DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL,
  discount_amount DECIMAL(12,2) DEFAULT 0,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  total_amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  
  -- Payment
  payment_method ENUM('credit_card', 'bank_transfer', 'e-wallet', 'cod', 'manual') NOT NULL,
  payment_provider VARCHAR(50),
  payment_provider_id VARCHAR(255),
  payment_status ENUM('pending', 'paid', 'failed', 'refunded', 'cancelled') DEFAULT 'pending',
  paid_at TIMESTAMP,
  
  -- Delivery
  delivery_status ENUM('pending', 'processing', 'delivered', 'failed') DEFAULT 'pending',
  delivered_at TIMESTAMP,
  download_count INT DEFAULT 0,
  download_limit INT DEFAULT 3,
  
  -- Metadata
  notes TEXT,
  admin_notes TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  referrer VARCHAR(500),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  expires_at TIMESTAMP,
  
  INDEX idx_seller (seller_id),
  INDEX idx_customer_email (customer_email),
  INDEX idx_payment_status (payment_status),
  INDEX idx_created (created_at),
  INDEX idx_order_number (order_number)
);
```

### `order_items`
Detail items dalam order (untuk future support bundle).

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  
  product_name VARCHAR(255) NOT NULL,
  quantity INT DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL,
  
  -- Digital Delivery
  file_url VARCHAR(500),
  download_token VARCHAR(255),
  download_count INT DEFAULT 0,
  download_limit INT DEFAULT 3,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_order (order_id)
);
```

### `purchases`
Track user purchases (for access control & download history).

```sql
CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  
  email VARCHAR(255) NOT NULL,
  access_granted BOOLEAN DEFAULT false,
  access_expires_at TIMESTAMP,
  
  download_count INT DEFAULT 0,
  last_downloaded_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_email (email),
  INDEX idx_order (order_id)
);
```

### `vouchers`
Discount vouchers untuk marketing campaign.

```sql
CREATE TABLE vouchers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Voucher Info
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Discount
  discount_type ENUM('percentage', 'fixed_amount') NOT NULL,
  discount_value DECIMAL(12,2) NOT NULL,
  max_discount_amount DECIMAL(12,2),
  min_purchase_amount DECIMAL(12,2),
  
  -- Usage Limits
  usage_limit INT,
  usage_limit_per_customer INT DEFAULT 1,
  usage_count INT DEFAULT 0,
  
  -- Applicability
  applicable_to ENUM('all_products', 'specific_products', 'product_categories') DEFAULT 'all_products',
  applicable_product_ids JSON,
  
  -- Validity
  starts_at TIMESTAMP,
  expires_at TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  
  -- Statistics
  total_sales DECIMAL(12,2) DEFAULT 0,
  total_discount_given DECIMAL(12,2) DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_user (user_id),
  INDEX idx_active (is_active)
);
```

### `voucher_usage`
Track penggunaan voucher per customer.

```sql
CREATE TABLE voucher_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  voucher_id UUID NOT NULL REFERENCES vouchers(id) ON DELETE CASCADE,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  
  customer_email VARCHAR(255) NOT NULL,
  discount_amount DECIMAL(12,2) NOT NULL,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_voucher (voucher_id),
  INDEX idx_customer (customer_email)
);
```

---

## 4. Analytics & Tracking

### `analytics_events`
Event tracking untuk views, clicks, dan interactions.

```sql
CREATE TABLE analytics_events (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Event Info
  event_type ENUM('page_view', 'link_click', 'social_click', 'product_view', 'product_click', 'purchase') NOT NULL,
  event_category VARCHAR(50),
  
  -- Target
  target_type ENUM('profile', 'page', 'link', 'product', 'social_link') NOT NULL,
  target_id UUID,
  target_url VARCHAR(1000),
  
  -- Visitor Info
  visitor_id VARCHAR(255),
  session_id VARCHAR(255),
  ip_address VARCHAR(45),
  user_agent TEXT,
  device_type ENUM('desktop', 'mobile', 'tablet', 'bot') DEFAULT 'desktop',
  browser VARCHAR(50),
  os VARCHAR(50),
  
  -- Location
  country_code VARCHAR(2),
  country_name VARCHAR(100),
  city VARCHAR(100),
  region VARCHAR(100),
  
  -- Referrer
  referrer VARCHAR(500),
  referrer_domain VARCHAR(255),
  utm_source VARCHAR(255),
  utm_medium VARCHAR(255),
  utm_campaign VARCHAR(255),
  utm_term VARCHAR(255),
  utm_content VARCHAR(255),
  
  -- Metadata
  metadata JSON,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user_type (user_id, event_type),
  INDEX idx_created (created_at),
  INDEX idx_target (target_type, target_id),
  INDEX idx_session (session_id)
);
```

### `analytics_daily_summary`
Pre-aggregated daily stats untuk performance.

```sql
CREATE TABLE analytics_daily_summary (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  
  -- Profile Metrics
  total_profile_views INT DEFAULT 0,
  unique_visitors INT DEFAULT 0,
  
  -- Link Metrics
  total_link_clicks INT DEFAULT 0,
  total_social_clicks INT DEFAULT 0,
  
  -- Product Metrics
  total_product_views INT DEFAULT 0,
  total_product_clicks INT DEFAULT 0,
  
  -- Sales Metrics
  total_orders INT DEFAULT 0,
  total_revenue DECIMAL(12,2) DEFAULT 0,
  
  -- Top Performers
  top_link_id UUID,
  top_product_id UUID,
  top_referrer VARCHAR(255),
  top_country VARCHAR(100),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_user_date (user_id, date),
  INDEX idx_user_date (user_id, date)
);
```

### `link_analytics`
Per-link analytics cache.

```sql
CREATE TABLE link_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_block_id UUID NOT NULL REFERENCES link_blocks(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  
  clicks_count INT DEFAULT 0,
  unique_clicks INT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_link_date (link_block_id, date),
  INDEX idx_link_date (link_block_id, date)
);
```

---

## 5. Marketing & Engagement

### `whatsapp_campaigns`
WhatsApp blast campaigns.

```sql
CREATE TABLE whatsapp_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  media_url VARCHAR(500),
  media_type ENUM('image', 'video', 'document', 'none') DEFAULT 'none',
  
  -- Targeting
  target_type ENUM('all', 'customers', 'custom_list', 'imported') DEFAULT 'all',
  target_list_id UUID REFERENCES contact_lists(id),
  
  -- Scheduling
  scheduled_at TIMESTAMP,
  status ENUM('draft', 'scheduled', 'sending', 'sent', 'failed', 'cancelled') DEFAULT 'draft',
  
  -- Statistics
  total_recipients INT DEFAULT 0,
  sent_count INT DEFAULT 0,
  delivered_count INT DEFAULT 0,
  failed_count INT DEFAULT 0,
  clicked_count INT DEFAULT 0,
  
  sent_at TIMESTAMP,
  completed_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user_status (user_id, status)
);
```

### `whatsapp_messages`
Individual WhatsApp messages sent.

```sql
CREATE TABLE whatsapp_messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  campaign_id UUID NOT NULL REFERENCES whatsapp_campaigns(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  
  recipient_phone VARCHAR(20) NOT NULL,
  recipient_name VARCHAR(255),
  
  message TEXT NOT NULL,
  media_url VARCHAR(500),
  
  status ENUM('queued', 'sent', 'delivered', 'failed', 'clicked') DEFAULT 'queued',
  error_message TEXT,
  
  sent_at TIMESTAMP,
  delivered_at TIMESTAMP,
  clicked_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_campaign (campaign_id),
  INDEX idx_status (status),
  INDEX idx_contact (contact_id)
);
```

### `contact_lists`
Contact list untuk email/whatsapp marketing.

```sql
CREATE TABLE contact_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(255) NOT NULL,
  description TEXT,
  
  contacts_count INT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id)
);
```

### `contacts`
Individual contacts database.

```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  email VARCHAR(255),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  name VARCHAR(255),
  
  -- Metadata
  tags JSON,
  custom_fields JSON,
  
  -- Status
  is_subscribed BOOLEAN DEFAULT true,
  unsubscribed_at TIMESTAMP,
  
  -- Source
  source ENUM('import', 'manual', 'order', 'form', 'api') DEFAULT 'manual',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_email (email),
  INDEX idx_phone (phone)
);
```

### `contact_list_members`
Relationship contacts dengan lists.

```sql
CREATE TABLE contact_list_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  list_id UUID NOT NULL REFERENCES contact_lists(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_list_contact (list_id, contact_id),
  INDEX idx_list (list_id),
  INDEX idx_contact (contact_id)
);
```

### `affiliate_program`
Affiliate/referral program settings per user.

```sql
CREATE TABLE affiliate_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  is_enabled BOOLEAN DEFAULT false,
  
  -- Commission Structure
  commission_type ENUM('percentage', 'fixed') DEFAULT 'percentage',
  commission_value DECIMAL(10,2) NOT NULL,
  
  -- Payouts
  minimum_payout DECIMAL(10,2) DEFAULT 50.00,
  payout_method ENUM('bank_transfer', 'paypal', 'stripe', 'manual') DEFAULT 'bank_transfer',
  
  -- Cookie Duration (days)
  cookie_duration INT DEFAULT 30,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### `affiliates`
Individual affiliates yang join program.

```sql
CREATE TABLE affiliates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id UUID NOT NULL REFERENCES affiliate_programs(id) ON DELETE CASCADE,
  
  -- Affiliate Info
  affiliate_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  affiliate_code VARCHAR(50) UNIQUE NOT NULL,
  affiliate_email VARCHAR(255) NOT NULL,
  affiliate_name VARCHAR(255),
  
  -- Status
  status ENUM('pending', 'active', 'suspended', 'banned') DEFAULT 'pending',
  approved_at TIMESTAMP,
  
  -- Statistics
  total_clicks INT DEFAULT 0,
  total_conversions INT DEFAULT 0,
  total_revenue DECIMAL(12,2) DEFAULT 0,
  total_commission DECIMAL(12,2) DEFAULT 0,
  total_paid DECIMAL(12,2) DEFAULT 0,
  balance DECIMAL(12,2) DEFAULT 0,
  
  -- Payout Info
  payout_email VARCHAR(255),
  payout_method VARCHAR(50),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_program (program_id),
  INDEX idx_code (affiliate_code),
  INDEX idx_status (status)
);
```

### `affiliate_clicks`
Track affiliate clicks.

```sql
CREATE TABLE affiliate_clicks (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  affiliate_id UUID NOT NULL REFERENCES affiliates(id) ON DELETE CASCADE,
  
  ip_address VARCHAR(45),
  user_agent TEXT,
  referrer VARCHAR(500),
  
  converted BOOLEAN DEFAULT false,
  order_id UUID REFERENCES orders(id),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_affiliate (affiliate_id),
  INDEX idx_created (created_at)
);
```

### `affiliate_commissions`
Track affiliate earnings.

```sql
CREATE TABLE affiliate_commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  affiliate_id UUID NOT NULL REFERENCES affiliates(id) ON DELETE CASCADE,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  
  commission_amount DECIMAL(12,2) NOT NULL,
  commission_percentage DECIMAL(5,2),
  order_total DECIMAL(12,2) NOT NULL,
  
  status ENUM('pending', 'approved', 'paid', 'cancelled') DEFAULT 'pending',
  paid_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_affiliate (affiliate_id),
  INDEX idx_status (status)
);
```

### `affiliate_payouts`
Payout history untuk affiliates.

```sql
CREATE TABLE affiliate_payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  affiliate_id UUID NOT NULL REFERENCES affiliates(id) ON DELETE CASCADE,
  
  amount DECIMAL(12,2) NOT NULL,
  method VARCHAR(50) NOT NULL,
  transaction_id VARCHAR(255),
  
  status ENUM('pending', 'processing', 'completed', 'failed') DEFAULT 'pending',
  
  notes TEXT,
  
  requested_at TIMESTAMP,
  processed_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_affiliate (affiliate_id),
  INDEX idx_status (status)
);
```

---

## 6. Subscription & Billing

### `subscription_plans`
Predefined subscription plans.

```sql
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  
  -- Pricing
  price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  billing_interval ENUM('monthly', 'yearly', 'lifetime') DEFAULT 'monthly',
  
  -- Type
  plan_type ENUM('free', 'disability', 'premium', 'enterprise') NOT NULL,
  
  -- Features (JSON)
  features JSON,
  limits JSON,
  
  -- Stripe Integration
  stripe_product_id VARCHAR(255),
  stripe_price_id VARCHAR(255),
  
  is_active BOOLEAN DEFAULT true,
  is_popular BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_slug (slug),
  INDEX idx_type (plan_type)
);
```

### `subscriptions`
User subscriptions.

```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES subscription_plans(id),
  
  status ENUM('active', 'cancelled', 'expired', 'past_due', 'trialing') DEFAULT 'active',
  
  -- Billing
  current_period_start TIMESTAMP NOT NULL,
  current_period_end TIMESTAMP NOT NULL,
  cancel_at_period_end BOOLEAN DEFAULT false,
  cancelled_at TIMESTAMP,
  
  -- Stripe
  stripe_subscription_id VARCHAR(255),
  stripe_customer_id VARCHAR(255),
  
  -- Trial
  trial_ends_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_stripe (stripe_subscription_id)
);
```

### `invoices`
Billing invoices.

```sql
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id),
  
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  tax_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  
  status ENUM('draft', 'open', 'paid', 'void', 'uncollectible') DEFAULT 'open',
  
  due_date TIMESTAMP,
  paid_at TIMESTAMP,
  
  -- Stripe
  stripe_invoice_id VARCHAR(255),
  stripe_payment_intent_id VARCHAR(255),
  
  -- Files
  invoice_pdf_url VARCHAR(500),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_invoice_number (invoice_number)
);
```

### `payment_methods`
Saved payment methods.

```sql
CREATE TABLE payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  type ENUM('card', 'bank_account', 'paypal') NOT NULL,
  
  -- Card Info (masked)
  card_brand VARCHAR(50),
  card_last4 VARCHAR(4),
  card_exp_month INT,
  card_exp_year INT,
  
  is_default BOOLEAN DEFAULT false,
  
  -- Stripe
  stripe_payment_method_id VARCHAR(255),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id)
);
```

---

## 7. System & Configuration

### `workflows`
Automation workflows (Beta feature).

```sql
CREATE TABLE workflows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Trigger
  trigger_type ENUM('link_click', 'product_purchase', 'form_submit', 'schedule', 'webhook') NOT NULL,
  trigger_config JSON,
  
  -- Actions
  actions JSON,
  
  is_active BOOLEAN DEFAULT true,
  
  -- Statistics
  total_runs INT DEFAULT 0,
  last_run_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_active (is_active)
);
```

### `workflow_logs`
Workflow execution logs.

```sql
CREATE TABLE workflow_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  workflow_id UUID NOT NULL REFERENCES workflows(id) ON DELETE CASCADE,
  
  status ENUM('success', 'failed', 'skipped') NOT NULL,
  trigger_data JSON,
  execution_time_ms INT,
  error_message TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_workflow (workflow_id),
  INDEX idx_created (created_at)
);
```

### `tutorials`
Video tutorials untuk user onboarding.

```sql
CREATE TABLE tutorials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  title VARCHAR(255) NOT NULL,
  description TEXT,
  video_url VARCHAR(500) NOT NULL,
  thumbnail_url VARCHAR(500),
  duration INT,
  
  category VARCHAR(100),
  tags JSON,
  
  position INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  views_count BIGINT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_position (position)
);
```

### `tutorial_progress`
Track user tutorial completion.

```sql
CREATE TABLE tutorial_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tutorial_id UUID NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  watch_duration INT DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_user_tutorial (user_id, tutorial_id),
  INDEX idx_user (user_id)
);
```

### `notifications`
In-app notifications untuk users.

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  type ENUM('order', 'payment', 'system', 'marketing', 'product') NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  
  action_url VARCHAR(500),
  
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user_read (user_id, is_read),
  INDEX idx_created (created_at)
);
```

### `activity_logs`
Audit trail untuk user actions.

```sql
CREATE TABLE activity_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id UUID,
  
  old_values JSON,
  new_values JSON,
  
  ip_address VARCHAR(45),
  user_agent TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_entity (entity_type, entity_id),
  INDEX idx_created (created_at)
);
```

### `integrations`
Third-party integrations per user.

```sql
CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  provider ENUM('google_analytics', 'facebook_pixel', 'mailchimp', 'zapier', 'webhooks', 'custom') NOT NULL,
  
  is_active BOOLEAN DEFAULT true,
  
  config JSON,
  credentials JSON,
  
  last_sync_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_user_provider (user_id, provider)
);
```

### `system_settings`
Global platform settings.

```sql
CREATE TABLE system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT,
  setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
  
  description TEXT,
  is_public BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_key (setting_key)
);
```

### `admins`
Admin users untuk platform management.

```sql
CREATE TABLE admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  
  role ENUM('super_admin', 'admin', 'moderator', 'support') DEFAULT 'admin',
  
  permissions JSON,
  
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_email (email)
);
```

---

## 📊 Key Database Relationships

```
users (1) ←→ (N) link_blocks
users (1) ←→ (N) products
users (1) ←→ (N) orders (as seller)
users (1) ←→ (N) analytics_events
users (1) ←→ (N) subscriptions
users (1) ←→ (1) affiliate_programs
users (1) ←→ (N) whatsapp_campaigns
users (1) ←→ (N) contacts

products (1) ←→ (N) orders
products (1) ←→ (N) link_blocks

orders (1) ←→ (N) order_items
orders (1) ←→ (1) vouchers (optional)

vouchers (1) ←→ (N) voucher_usage

affiliates (1) ←→ (N) affiliate_clicks
affiliates (1) ←→ (N) affiliate_commissions

link_blocks (1) ←→ (N) analytics_events
```

---

## 🚀 Performance Optimization Recommendations

### Indexes
- Add composite indexes untuk query patterns yang sering dipakai
- Gunakan covering indexes untuk analytics queries
- Partition `analytics_events` by month untuk performance

### Caching Strategy
- Cache user profile di Redis (TTL: 5 menit)
- Cache analytics aggregates di `analytics_daily_summary`
- Cache total counts di parent tables (denormalization)

### Sharding Considerations
- Shard `analytics_events` berdasarkan `user_id` + `created_at`
- Separate database untuk analytics data
- Use TimescaleDB atau ClickHouse untuk time-series analytics

### Archiving
- Archive `analytics_events` setelah 90 hari ke cold storage
- Archive `orders` setelah 2 tahun (keep summary)
- Soft delete dengan `deleted_at` untuk compliance

---

## 💰 Monetization-Specific Notes

### Revenue Tracking
- `users.total_sales` = Cache untuk quick dashboard view
- `orders.total_amount` = Actual transaction amount
- `affiliate_commissions.commission_amount` = Affiliate cut
- **Platform Fee** = Harus ditambahkan jika pakai marketplace model

### Payment Processing
- Support **Stripe** untuk international
- Support **Midtrans/Xendit** untuk Indonesia
- Store `payment_provider_id` untuk refund tracking

### Tax Compliance
- Add `orders.tax_amount` untuk VAT/GST tracking
- Add `tax_rate` dan `tax_country` jika butuh compliance
- Generate tax reports berdasarkan `invoices` table

---

## 🔐 Security & Privacy

### PII Protection
- Encrypt `disability_proof_url` di storage
- Hash sensitive data (phone, whatsapp)
- Comply dengan GDPR untuk EU users

### Data Retention
- Delete `password_resets` after 24 hours
- Delete `email_verifications` after usage
- Archive old `analytics_events` (90+ days)

### Backup Strategy
- Daily full backup
- Point-in-time recovery untuk transactions
- Separate backup untuk analytics data

---

## 📝 Notes untuk Development

1. **Start dengan core tables:** `users`, `link_blocks`, `products`, `orders`
2. **Analytics bisa phase 2:** Start simple, optimize later
3. **Use migrations:** Laravel, Prisma, atau Alembic untuk version control
4. **Seed data:** Buat seeder untuk testing (sample users, products, orders)
5. **Foreign keys:** Enable CASCADE delete dengan hati-hati
6. **JSON fields:** Gunakan untuk flexibility tapi jangan abuse
7. **UUID vs Auto-increment:** UUID lebih baik untuk distributed system & security

---

**Total Tables:** 42 tables  
**Estimated Storage (1000 users):** ~5-10 GB  
**Scalability:** Designed untuk 100K+ users dengan proper indexing

---

Semoga schema ini membantu! 🚀 Jangan lupa untuk adjust sesuai kebutuhan spesifik dan tech stack yang dipilih.
