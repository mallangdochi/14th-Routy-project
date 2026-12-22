/** Server-only. Direct PostgreSQL connection using a dedicated non-BYPASSRLS role. */
import { createHash } from "node:crypto";
import { Pool, type PoolClient } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type CacheEntry = {
  rows: Record<string, unknown>[];
  fetchedAt: string;
  fresh: boolean;
};
const SCHEMA = "routy_private";
let pool: Pool | undefined;
const cacheEnabled = () =>
  process.env.TOUR_CACHE_ENABLED === "true" &&
  Boolean(process.env.TOUR_CACHE_DATABASE_URL?.trim());
const dbConfigured = () => Boolean(process.env.TOUR_CACHE_DATABASE_URL?.trim());
export function tourCacheEnabled() {
  return cacheEnabled();
}
export function identityHash(parts: unknown): string {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}
function connection(): Pool {
  if (pool) return pool;
  const raw = process.env.TOUR_CACHE_DATABASE_URL?.trim();
  if (!raw) throw new Error("TOUR_CACHE_DB_NOT_CONFIGURED");
  const u = new URL(raw);
  const user = decodeURIComponent(u.username);
  if (
    !["postgres:", "postgresql:"].includes(u.protocol) ||
    !(
      user === "routy_tour_cache_worker" ||
      /^routy_tour_cache_worker\.[a-z0-9]+$/u.test(user)
    ) ||
    !u.password ||
    !u.hostname ||
    !u.pathname.slice(1)
  )
    throw new Error("TOUR_CACHE_DB_ROLE_INVALID");
  // Pass individual fields, never sslmode/options supplied in a URL. Require verified TLS.
  pool = new Pool({
    host: u.hostname,
    port: Number(u.port || 5432),
    user,
    password: decodeURIComponent(u.password),
    database: decodeURIComponent(u.pathname.slice(1)),
    // ssl: { rejectUnauthorized: true },
    ssl: {
      rejectUnauthorized: true,
      ca: readFileSync(
        resolve(process.cwd(), "certs", "prod-ca-2021.crt"),
        "utf8",
      ),
    },
    max: 2,
    connectionTimeoutMillis: 3000,
    idleTimeoutMillis: 10_000,
    query_timeout: 4000,
    statement_timeout: 3500,
  });
  pool.on("error", () => console.error("[tour cache] pool_error"));
  return pool;
}
const tableFor = (endpoint: string) =>
  endpoint === "detailImage2" ? "tour_photo_cache_v1" : "tour_place_cache_v1";

export async function readTourRows(
  endpoint: string,
  id: string,
): Promise<CacheEntry | null> {
  if (!cacheEnabled()) return null;
  try {
    const result = await connection().query(
      `select payload, fetched_at, expires_at > now() as fresh from ${SCHEMA}.${tableFor(endpoint)}
       where cache_key=$1 and endpoint=$2 and stale_until > now()`,
      [id, endpoint],
    );
    const row = result.rows[0];
    if (!row || !Array.isArray(row.payload)) return null;
    return {
      rows: row.payload,
      fetchedAt: new Date(row.fetched_at).toISOString(),
      fresh: Boolean(row.fresh),
    };
  } catch {
    console.error("[tour cache] read_failed");
    return null;
  }
}
export async function writeTourRows(
  endpoint: string,
  id: string,
  rows: Record<string, unknown>[],
) {
  if (!cacheEnabled()) return;
  const json = JSON.stringify(rows);
  if (Buffer.byteLength(json) > 500_000) return;
  const positive = rows.length > 0;
  const ttl = !positive
    ? 600
    : endpoint === "detailImage2" || endpoint === "detailCommon2"
      ? 7 * 86400
      : 86400;
  // No stale negative results. Images get only a short grace period, and are revalidated on refresh.
  const grace = !positive ? 0 : endpoint === "detailImage2" ? 86400 : 7 * 86400;
  const table = `${SCHEMA}.${tableFor(endpoint)}`;
  try {
    await connection().query(
      `insert into ${table} as current_cache(cache_key, endpoint, payload, fetched_at, expires_at, stale_until)
       values ($1,$2,$3::jsonb,now(),now()+$4*interval '1 second',now()+($4+$5)*interval '1 second')
       on conflict(cache_key) do update set payload=excluded.payload,fetched_at=excluded.fetched_at,
       expires_at=excluded.expires_at,stale_until=excluded.stale_until
       where current_cache.fetched_at <= excluded.fetched_at`,
      [id, endpoint, json, ttl, grace],
    );
    await connection().query(
      `delete from ${table} where cache_key in (select cache_key from ${table} where stale_until < now() order by stale_until limit 64)`,
    );
    // Bounded retention, not a global schema maintenance command.
    await connection().query(
      `delete from ${table} where cache_key in (select cache_key from ${table} order by fetched_at desc offset 15000 limit 64)`,
    );
  } catch {
    console.error("[tour cache] write_failed");
  }
}

export async function readTourMapping(
  id: string,
): Promise<Record<string, unknown> | null> {
  if (!cacheEnabled()) return null;
  try {
    const r = await connection().query(
      `select payload from ${SCHEMA}.tour_place_mapping_v1 where identity_key=$1 and expires_at>now()`,
      [id],
    );
    const payload = r.rows[0]?.payload;
    return payload && typeof payload === "object" && !Array.isArray(payload)
      ? payload
      : null;
  } catch {
    console.error("[tour cache] mapping_read_failed");
    return null;
  }
}
export async function writeTourMapping(
  id: string,
  item: Record<string, unknown>,
) {
  if (!cacheEnabled()) return;
  const contentId = String(item.contentid ?? ""),
    type = String(item.contenttypeid ?? "");
  if (
    !/^\d{1,20}$/.test(contentId) ||
    !["12", "14", "15", "25", "28", "32", "38", "39"].includes(type)
  )
    return;
  const payload = Object.fromEntries(
    ["contentid", "contenttypeid", "title", "addr1", "mapx", "mapy"].flatMap(
      (k) => {
        const v = item[k];
        return typeof v === "string" || typeof v === "number"
          ? [[k, String(v).slice(0, 1000)]]
          : [];
      },
    ),
  );
  if (Buffer.byteLength(JSON.stringify(payload)) > 8000) return;
  try {
    await connection().query(
      `insert into ${SCHEMA}.tour_place_mapping_v1(identity_key,content_id,content_type_id,payload,verified_at,expires_at)
       values ($1,$2,$3,$4::jsonb,now(),now()+interval '30 days')
       on conflict(identity_key) do update set content_id=excluded.content_id,content_type_id=excluded.content_type_id,
       payload=excluded.payload,verified_at=excluded.verified_at,expires_at=excluded.expires_at`,
      [id, contentId, type, JSON.stringify(payload)],
    );
    await connection().query(
      `delete from ${SCHEMA}.tour_place_mapping_v1 where identity_key in (
       select identity_key from ${SCHEMA}.tour_place_mapping_v1 where expires_at<now() order by expires_at limit 64)`,
    );
    await connection().query(
      `delete from ${SCHEMA}.tour_place_mapping_v1 where identity_key in (
       select identity_key from ${SCHEMA}.tour_place_mapping_v1 order by verified_at desc offset 15000 limit 64)`,
    );
  } catch {
    console.error("[tour cache] mapping_write_failed");
  }
}

const positiveInt = (
  value: string | undefined,
  fallback: number,
  max: number,
) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= max ? n : fallback;
};
const localCounters = new Map<string, { count: number; expires: number }>();
let localBlockedUntil = 0;
export type TourQuotaReason =
  | "LOCAL_DAILY_LIMIT"
  | "LOCAL_MINUTE_LIMIT"
  | "UPSTREAM_COOLDOWN";
// export class TourQuotaError extends Error {
//   constructor(
//     readonly reason: TourQuotaReason,
//     readonly retryAtMs: number,
//   ) {
//     super("TOUR_QUOTA_LIMIT");
//     this.name = "TourQuotaError";
//   }
// }
export class TourQuotaError extends Error {
  readonly reason: TourQuotaReason;
  readonly retryAtMs: number;

  constructor(reason: TourQuotaReason, retryAtMs: number) {
    super("TOUR_QUOTA_LIMIT");

    this.name = "TourQuotaError";
    this.reason = reason;
    this.retryAtMs = retryAtMs;
  }
}

export class TourBudgetStoreError extends Error {
  constructor() {
    super("TOUR_BUDGET_STORE_UNAVAILABLE");
    this.name = "TourBudgetStoreError";
  }
}
function bucketKeys(now: Date) {
  const korea = new Date(now.getTime() + 9 * 3600_000).toISOString();
  const day = korea.slice(0, 10);
  const minute = now.toISOString().slice(0, 16).replace(/\D/g, "");
  const midnight = new Date(day + "T00:00:00+09:00").getTime() + 86400_000;
  return [
    {
      key: `day:${day}`,
      limit: positiveInt(process.env.TOUR_API_DAILY_LIMIT, 900, 1_000_000),
      expires: midnight,
    },
    {
      key: `minute:${minute}`,
      limit: positiveInt(process.env.TOUR_API_MINUTE_LIMIT, 35, 10000),
      expires: Math.floor(now.getTime() / 60000) * 60000 + 60000,
    },
  ];
}
/** Count actual upstream attempts, including failed attempts, independent of persistent-content opt-in. */
export async function reserveTourCall(): Promise<void> {
  const now = Date.now(),
    keys = bucketKeys(new Date(now));
  if (localBlockedUntil > now)
    throw new TourQuotaError("UPSTREAM_COOLDOWN", localBlockedUntil);
  if (!dbConfigured()) {
    for (const [key, value] of localCounters)
      if (value.expires <= now) localCounters.delete(key);
    const exhausted = keys.find(
      (b) => (localCounters.get(b.key)?.count ?? 0) >= b.limit,
    );
    if (exhausted)
      throw new TourQuotaError(
        exhausted.key.startsWith("day:")
          ? "LOCAL_DAILY_LIMIT"
          : "LOCAL_MINUTE_LIMIT",
        exhausted.expires,
      );
    for (const b of keys)
      localCounters.set(b.key, {
        count: (localCounters.get(b.key)?.count ?? 0) + 1,
        expires: b.expires,
      });
    return;
  }
  let client: PoolClient | undefined;
  try {
    client = await connection().connect();
    await client.query("begin");
    // Serialize reservations across Vercel instances. A fixed transaction lock is scoped to this database only.
    await client.query("select pg_advisory_xact_lock(824390281)");
    const blocked = await client.query(
      `select expires_at from ${SCHEMA}.tour_api_usage_v1 where bucket_key='cooldown' and expires_at > now()`,
    );
    if (blocked.rowCount) {
      const expires = new Date(blocked.rows[0]?.expires_at).getTime();
      const until = Number.isFinite(expires) ? expires : now + 60_000;
      localBlockedUntil = Math.max(localBlockedUntil, until);
      throw new TourQuotaError("UPSTREAM_COOLDOWN", localBlockedUntil);
    }
    for (const b of keys) {
      const r = await client.query(
        `insert into ${SCHEMA}.tour_api_usage_v1 as usage(bucket_key,call_count,expires_at)
        values($1,1,$2) on conflict(bucket_key) do update set call_count=
        usage.call_count+1 where usage.call_count < $3 returning call_count`,
        [b.key, new Date(b.expires), b.limit],
      );
      if (!r.rowCount)
        throw new TourQuotaError(
          b.key.startsWith("day:") ? "LOCAL_DAILY_LIMIT" : "LOCAL_MINUTE_LIMIT",
          b.expires,
        );
    }
    await client.query(`delete from ${SCHEMA}.tour_api_usage_v1 where bucket_key in (
      select bucket_key from ${SCHEMA}.tour_api_usage_v1 where expires_at < now() limit 128)`);
    await client.query("commit");
  } catch (error) {
    if (client)
      try {
        await client.query("rollback");
      } catch {
        /* no details */
      }
    if (error instanceof TourQuotaError) throw error;
    // console.error("[tour cache] quota_store_failed");
    console.error("[tour cache] quota_store_failed", {
      code:
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        typeof error.code === "string"
          ? error.code
          : "UNKNOWN",

      name: error instanceof Error ? error.name : "UnknownError",

      extraCaConfigured: Boolean(process.env.NODE_EXTRA_CA_CERTS),

      databaseConfigured: Boolean(process.env.TOUR_CACHE_DATABASE_URL),
    });
    // Configured durable guard must not fail open and exhaust the provider budget.
    throw new TourBudgetStoreError();
  } finally {
    client?.release();
  }
}
// Align local daily backoff with the same KST boundary used by bucketKeys.
// This is our budget boundary, not a guarantee of the provider's reset time.
export function secondsUntilQuotaReset(now = Date.now()): number {
  return Math.ceil((bucketKeys(new Date(now))[0].expires - now) / 1000) + 5;
}
export async function pauseTourCalls(seconds: number) {
  const until = Date.now() + Math.max(60, Math.min(seconds, 86405)) * 1000;
  localBlockedUntil = Math.max(localBlockedUntil, until);
  if (!dbConfigured()) return localBlockedUntil;
  try {
    const r = await connection().query(
      `insert into ${SCHEMA}.tour_api_usage_v1 as usage(bucket_key,call_count,expires_at)
      values('cooldown',0,$1) on conflict(bucket_key) do update set expires_at=greatest(
      usage.expires_at,excluded.expires_at) returning expires_at`,
      [new Date(until)],
    );
    const expires = new Date(r.rows[0]?.expires_at).getTime();
    if (Number.isFinite(expires))
      localBlockedUntil = Math.max(localBlockedUntil, expires);
  } catch {
    console.error("[tour cache] cooldown_write_failed");
  }
  return localBlockedUntil;
}
