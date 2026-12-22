// Unified Resilient Data-Access Layer for SM NextGen Growth OS
// Supports Managed PostgreSQL with automatic failover to local JSON persistence if PG is unreachable.
import fs from "fs";
import path from "path";
import { PostgresCollection, getPool } from "./postgresDb.js";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "growth_os_db.json");

const INITIAL_SCHEMA = {
  users: [],
  workspaces: [],
  workspace_members: [],
  businesses: [],
  audits: [],
  tasks: [],
  reviews: [],
  posts: [],
  settings: [],
  integrations: [],
  gmb_reviews: [],
  gmb_telemetry: [],
  password_resets: [],
  leads: [],
  campaigns: [],
  keywords: [],
  competitors: [],
  whatsapp_flows: [],
  automations: [],
  workflows: [],
  ai_employees: [],
  agent_runs: [],
  notifications: [],
  team_members: [],
  metrics_snapshots: [],
  website_scans: [],
  feedbacks: [],
  ai_provider_configs: [],
  ai_tasks: [],
  ai_approvals: [],
  ai_approval_policies: [],
  ai_memory: [],
  ai_usage_logs: [],
  ai_orchestrations: [],
};

// Circuit-breaker for PG reachability so failed cloud PG does not stall/fail every request
let pgStatusChecked = false;
let pgIsReachable = false;
let pgLastCheckAt = 0;
const PG_RECHECK_MS = 60_000;

async function canUsePostgres() {
  const hasPg = Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.SUPABASE_DB_URL
  );
  if (!hasPg) return false;

  const now = Date.now();
  if (pgStatusChecked && now - pgLastCheckAt < PG_RECHECK_MS) {
    return pgIsReachable;
  }

  try {
    const pool = getPool();
    if (!pool) {
      pgIsReachable = false;
      pgStatusChecked = true;
      pgLastCheckAt = now;
      return false;
    }
    await pool.query("SELECT 1");
    pgIsReachable = true;
  } catch (err) {
    pgIsReachable = false;
    console.warn("[DB Failover] PostgreSQL unreachable, activating persistent JSON store:", err.message);
  }
  pgStatusChecked = true;
  pgLastCheckAt = now;
  return pgIsReachable;
}

function isConnectionError(err) {
  const msg = String(err?.message || "");
  return (
    msg.includes("ENOTFOUND") ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("ETIMEDOUT") ||
    msg.includes("tenant/user") ||
    msg.includes("Connection terminated") ||
    msg.includes("does not exist") ||
    err?.code === "XX000"
  );
}

function readLocalDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_SCHEMA, null, 2), "utf-8");
      return { ...INITIAL_SCHEMA };
    }
    const data = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(data);
    return { ...INITIAL_SCHEMA, ...parsed };
  } catch (err) {
    console.error("[Local DB Error] Reading database file failed:", err);
    return { ...INITIAL_SCHEMA };
  }
}

function writeLocalDb(data) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const tempFile = `${DB_FILE}.${Date.now()}.${Math.random().toString(36).slice(2, 6)}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    console.error("[Local DB Error] Write failed:", err);
    throw err;
  }
}

class LocalJsonCollection {
  constructor(name) {
    this.name = name;
  }

  async find(query = {}) {
    const dbData = readLocalDb();
    const items = dbData[this.name] || [];
    return items.filter((item) => {
      for (const [key, val] of Object.entries(query)) {
        if (item[key] !== val) return false;
      }
      return true;
    });
  }

  async findOne(query = {}) {
    const results = await this.find(query);
    return results[0] || null;
  }

  async insertOne(doc) {
    const dbData = readLocalDb();
    if (!dbData[this.name]) dbData[this.name] = [];
    const id = doc.id || `${this.name.slice(0, 3)}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newDoc = {
      ...doc,
      id,
      createdAt: doc.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dbData[this.name].push(newDoc);
    writeLocalDb(dbData);
    return newDoc;
  }

  async updateOne(query, updates) {
    const dbData = readLocalDb();
    const items = dbData[this.name] || [];
    const index = items.findIndex((item) => {
      for (const [key, val] of Object.entries(query)) {
        if (item[key] !== val) return false;
      }
      return true;
    });

    if (index === -1) return null;

    const existing = items[index];
    const updated = {
      ...existing,
      ...updates,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    };
    dbData[this.name][index] = updated;
    writeLocalDb(dbData);
    return updated;
  }

  async deleteOne(query) {
    const dbData = readLocalDb();
    const items = dbData[this.name] || [];
    const index = items.findIndex((item) => {
      for (const [key, val] of Object.entries(query)) {
        if (item[key] !== val) return false;
      }
      return true;
    });

    if (index === -1) return false;
    dbData[this.name].splice(index, 1);
    writeLocalDb(dbData);
    return true;
  }

  async deleteMany(query) {
    const dbData = readLocalDb();
    const items = dbData[this.name] || [];
    const remaining = items.filter((item) => {
      for (const [key, val] of Object.entries(query)) {
        if (item[key] === val) return false;
      }
      return true;
    });
    dbData[this.name] = remaining;
    writeLocalDb(dbData);
    return true;
  }

  async count(query = {}) {
    const results = await this.find(query);
    return results.length;
  }
}

class DynamicCollection {
  constructor(name, tableName) {
    this.name = name;
    this.tableName = tableName;
    this.localCol = new LocalJsonCollection(name);
    this.pgCol = new PostgresCollection(tableName);
  }

  async exec(op, ...args) {
    if (await canUsePostgres()) {
      try {
        return await this.pgCol[op](...args);
      } catch (err) {
        if (isConnectionError(err)) {
          pgIsReachable = false;
          pgLastCheckAt = Date.now();
          console.warn(`[DB Fallback:${this.name}] Switching to persistent local JSON store:`, err.message);
          return await this.localCol[op](...args);
        }
        throw err;
      }
    }
    return await this.localCol[op](...args);
  }

  findOne(query) {
    return this.exec("findOne", query);
  }
  find(query, options) {
    return this.exec("find", query, options);
  }
  insertOne(doc) {
    return this.exec("insertOne", doc);
  }
  updateOne(query, updates) {
    return this.exec("updateOne", query, updates);
  }
  deleteOne(query) {
    return this.exec("deleteOne", query);
  }
  deleteMany(query) {
    return this.exec("deleteMany", query);
  }
  count(query = {}) {
    return this.exec("count", query);
  }
}

function createCollection(name, tableName) {
  return new DynamicCollection(name, tableName || name);
}

export const db = {
  users: createCollection("users", "users"),
  workspaces: createCollection("workspaces", "workspaces"),
  workspaceMembers: createCollection("workspace_members", "workspace_members"),
  businesses: createCollection("businesses", "businesses"),
  audits: createCollection("audits", "audits"),
  tasks: createCollection("tasks", "tasks"),
  reviews: createCollection("reviews", "reviews"),
  gmbReviews: createCollection("gmb_reviews", "gmb_reviews"),
  gmbTelemetry: createCollection("gmb_telemetry", "gmb_telemetry"),
  passwordResets: createCollection("password_resets", "password_resets"),
  posts: createCollection("posts", "posts"),
  settings: createCollection("settings", "settings"),
  integrations: createCollection("integrations", "integrations"),
  leads: createCollection("leads", "leads"),
  campaigns: createCollection("campaigns", "campaigns"),
  keywords: createCollection("keywords", "keywords"),
  competitors: createCollection("competitors", "competitors"),
  whatsappFlows: createCollection("whatsapp_flows", "whatsapp_flows"),
  automations: createCollection("automations", "automations"),
  workflows: createCollection("workflows", "workflows"),
  aiEmployees: createCollection("ai_employees", "ai_employees"),
  agentRuns: createCollection("agent_runs", "agent_runs"),
  notifications: createCollection("notifications", "notifications"),
  teamMembers: createCollection("team_members", "team_members"),
  metricsSnapshots: createCollection("metrics_snapshots", "metrics_snapshots"),
  websiteScans: createCollection("website_scans", "website_scans"),
  feedbacks: createCollection("feedbacks", "feedbacks"),
  aiProviderConfigs: createCollection("ai_provider_configs", "ai_provider_configs"),
  aiTasks: createCollection("ai_tasks", "ai_tasks"),
  aiApprovals: createCollection("ai_approvals", "ai_approvals"),
  aiApprovalPolicies: createCollection("ai_approval_policies", "ai_approval_policies"),
  aiMemory: createCollection("ai_memory", "ai_memory"),
  aiUsageLogs: createCollection("ai_usage_logs", "ai_usage_logs"),
  aiOrchestrations: createCollection("ai_orchestrations", "ai_orchestrations"),
};

export default db;
