-- SM NextGen Growth OS — Relational Production PostgreSQL Schema
-- Compatible with PostgreSQL 14+, Supabase PostgreSQL, Neon Serverless Postgres, AWS RDS

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'USER',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

CREATE TABLE IF NOT EXISTS workspaces (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  owner_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan VARCHAR(32) NOT NULL DEFAULT 'STARTER',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_workspaces_owner ON workspaces(owner_id);

CREATE TABLE IF NOT EXISTS workspace_members (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(32) NOT NULL DEFAULT 'MEMBER',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_workspace_member UNIQUE (workspace_id, user_id)
);

CREATE TABLE IF NOT EXISTS businesses (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  created_by VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  secondary_categories JSONB DEFAULT '[]'::jsonb,
  country VARCHAR(128) NOT NULL,
  city VARCHAR(128) NOT NULL,
  address TEXT NOT NULL,
  website VARCHAR(512),
  phone VARCHAR(64),
  description TEXT,
  services JSONB DEFAULT '[]'::jsonb,
  opening_hours VARCHAR(255),
  target_customers TEXT,
  primary_goal VARCHAR(255),
  is_completed BOOLEAN NOT NULL DEFAULT false,
  google_connected BOOLEAN NOT NULL DEFAULT false,
  google_place_id VARCHAR(255),
  google_maps_url TEXT,
  google_account VARCHAR(255),
  store_code VARCHAR(64) DEFAULT '03602514580438245940',
  cid VARCHAR(64) DEFAULT '14709717892477010566',
  gmb_rating NUMERIC(2,1) DEFAULT 5.0,
  gmb_review_count INTEGER DEFAULT 9,
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settings (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  ai_tone VARCHAR(64) DEFAULT 'Professional & Warm',
  primary_goal VARCHAR(255),
  currency VARCHAR(16) DEFAULT 'INR',
  notification_email VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_settings_business UNIQUE (business_id)
);

CREATE TABLE IF NOT EXISTS audits (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  summary TEXT,
  factors JSONB NOT NULL DEFAULT '[]'::jsonb,
  breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
  opportunities JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tasks (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  title VARCHAR(512) NOT NULL,
  category VARCHAR(128) NOT NULL,
  priority VARCHAR(32) NOT NULL DEFAULT 'MEDIUM',
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  due VARCHAR(64),
  impact VARCHAR(64),
  notes TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  author VARCHAR(255) NOT NULL,
  avatar VARCHAR(16),
  rating INTEGER NOT NULL DEFAULT 5,
  date VARCHAR(64),
  text TEXT NOT NULL,
  sentiment VARCHAR(32) NOT NULL DEFAULT 'POSITIVE',
  theme VARCHAR(128),
  status VARCHAR(32) NOT NULL DEFAULT 'UNANSWERED',
  response TEXT,
  response_published_at TIMESTAMPTZ,
  source VARCHAR(64) DEFAULT 'manual',
  ai_drafts JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS posts (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  title VARCHAR(255),
  content TEXT NOT NULL,
  platform VARCHAR(64) DEFAULT 'Google Business Post',
  cta VARCHAR(64) DEFAULT 'Call Now',
  cta_url TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'DRAFT',
  scheduled_for TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS integrations (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64) REFERENCES businesses(id) ON DELETE SET NULL,
  provider VARCHAR(64) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'CONNECTED',
  account_email VARCHAR(255),
  scopes JSONB DEFAULT '[]'::jsonb,
  access_token TEXT,
  refresh_token TEXT,
  token_type VARCHAR(64) DEFAULT 'Bearer',
  expires_at TIMESTAMPTZ,
  metadata JSONB DEFAULT '{}'::jsonb,
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(64),
  email VARCHAR(255),
  source VARCHAR(64) DEFAULT 'Website Form',
  stage VARCHAR(64) DEFAULT 'New Lead',
  value NUMERIC(12,2) DEFAULT 0,
  note TEXT,
  follow_up VARCHAR(128),
  ai_score INTEGER DEFAULT 70,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS campaigns (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  channel VARCHAR(64) DEFAULT 'Meta Ads',
  status VARCHAR(32) DEFAULT 'Active',
  spend NUMERIC(12,2) DEFAULT 0,
  leads INTEGER DEFAULT 0,
  revenue NUMERIC(12,2) DEFAULT 0,
  cpl NUMERIC(12,2) DEFAULT 0,
  roas VARCHAR(32) DEFAULT '0x',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS keywords (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  term VARCHAR(255) NOT NULL,
  rank INTEGER DEFAULT 10,
  change INTEGER DEFAULT 0,
  volume INTEGER DEFAULT 500,
  difficulty VARCHAR(32) DEFAULT 'Medium',
  ai_advice TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS competitors (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  rating NUMERIC(2,1) DEFAULT 4.5,
  reviews INTEGER DEFAULT 0,
  posts_per_mo INTEGER DEFAULT 2,
  speed VARCHAR(32) DEFAULT '70/100',
  share VARCHAR(32) DEFAULT '25%',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_employees (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  agent_key VARCHAR(64) NOT NULL,
  name VARCHAR(128) NOT NULL,
  role VARCHAR(128) NOT NULL,
  section VARCHAR(64) NOT NULL,
  status VARCHAR(32) DEFAULT 'Active',
  instructions TEXT,
  tasks_done INTEGER DEFAULT 0,
  last_run_at TIMESTAMPTZ,
  last_output TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS agent_runs (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  agent_key VARCHAR(64) NOT NULL,
  employee_name VARCHAR(128) NOT NULL,
  prompt TEXT,
  output TEXT NOT NULL,
  source VARCHAR(64) DEFAULT 'gemini-ai',
  status VARCHAR(32) DEFAULT 'COMPLETED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workflows (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  active BOOLEAN DEFAULT true,
  runs INTEGER DEFAULT 0,
  last_run_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id VARCHAR(64) PRIMARY KEY,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  unread BOOLEAN DEFAULT true,
  target_nav VARCHAR(64) DEFAULT 'dashboard',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- AI WORKFORCE TABLES
CREATE TABLE IF NOT EXISTS ai_provider_configs (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  preferred_provider VARCHAR(32) DEFAULT 'gemini',
  fallback_enabled BOOLEAN DEFAULT true,
  fallback_provider VARCHAR(32) DEFAULT 'openai',
  monthly_token_budget INTEGER DEFAULT 2000000,
  monthly_cost_cap_usd NUMERIC(10,2) DEFAULT 25.00,
  max_task_duration_ms INTEGER DEFAULT 25000,
  retry_count INTEGER DEFAULT 1,
  models_enabled JSONB DEFAULT '{}'::jsonb,
  task_routing JSONB DEFAULT '{}'::jsonb,
  gemini_api_key_enc TEXT,
  openai_api_key_enc TEXT,
  gemini_key_hint VARCHAR(64),
  openai_key_hint VARCHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_tasks (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  orchestration_id VARCHAR(64),
  employee_key VARCHAR(64) NOT NULL,
  employee_name VARCHAR(128) NOT NULL,
  department VARCHAR(64),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority VARCHAR(32) DEFAULT 'Medium',
  deadline VARCHAR(64),
  status VARCHAR(32) DEFAULT 'Pending',
  expected_output TEXT,
  actual_output TEXT,
  execution_logs JSONB DEFAULT '[]'::jsonb,
  approval_required BOOLEAN DEFAULT false,
  approval_id VARCHAR(64),
  idempotency_key VARCHAR(128),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_approvals (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  task_id VARCHAR(64),
  employee_key VARCHAR(64),
  employee_name VARCHAR(128),
  action_type VARCHAR(64) NOT NULL,
  title VARCHAR(255) NOT NULL,
  summary TEXT,
  payload JSONB DEFAULT '{}'::jsonb,
  status VARCHAR(32) DEFAULT 'Pending Approval',
  reviewer_name VARCHAR(128),
  reviewer_email VARCHAR(255),
  review_note TEXT,
  reviewed_at TIMESTAMPTZ,
  executed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_approval_policies (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  rules JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_memory (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64) REFERENCES businesses(id) ON DELETE CASCADE,
  employee_key VARCHAR(64),
  scope VARCHAR(32) DEFAULT 'shared',
  category VARCHAR(64) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_by VARCHAR(128),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_usage_logs (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64),
  employee_id VARCHAR(64),
  employee_key VARCHAR(64),
  employee_name VARCHAR(128),
  provider VARCHAR(32),
  model VARCHAR(64),
  task_category VARCHAR(64),
  prompt_tokens INTEGER DEFAULT 0,
  completion_tokens INTEGER DEFAULT 0,
  total_tokens INTEGER DEFAULT 0,
  estimated_cost_usd NUMERIC(10,6) DEFAULT 0,
  latency_ms INTEGER DEFAULT 0,
  status VARCHAR(32) DEFAULT 'SUCCESS',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_orchestrations (
  id VARCHAR(64) PRIMARY KEY,
  workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  business_id VARCHAR(64) NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  instruction TEXT NOT NULL,
  status VARCHAR(32) DEFAULT 'Running',
  plan JSONB DEFAULT '[]'::jsonb,
  unified_brief TEXT,
  task_ids JSONB DEFAULT '[]'::jsonb,
  created_by VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
