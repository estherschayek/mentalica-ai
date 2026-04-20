import pg from "pg";

export const SCHEMA = "public";
export const TABLE = "therapist_registrations";
const TABLE_QUALIFIED = `${SCHEMA}.${TABLE}`;
const LEGACY_SCHEMA = "רישום מטפל";

function connectionString() {
  const url = process.env.DATABASE_URL;
  if (!url || !url.trim()) {
    throw new Error("DATABASE_URL is missing. Set it in server/therapist/.env");
  }
  return url.trim();
}

function connectionStringWithoutSslMode(url) {
  const trimmed = url.trim();
  const q = trimmed.indexOf("?");
  if (q === -1) return trimmed;
  const base = trimmed.slice(0, q);
  const params = trimmed
    .slice(q + 1)
    .split("&")
    .filter((p) => p.length > 0 && !/^sslmode=/i.test(p));
  return params.length ? `${base}?${params.join("&")}` : base;
}

export function createPool() {
  const strict =
    String(process.env.DATABASE_SSL_REJECT_UNAUTHORIZED || "").toLowerCase() === "true";
  const conn = strict ? connectionString() : connectionStringWithoutSslMode(connectionString());
  return new pg.Pool({
    connectionString: conn,
    ssl: strict ? { rejectUnauthorized: true } : { rejectUnauthorized: false },
  });
}

async function migrateLegacyHebrewSchema(pool) {
  const { rows } = await pool.query(
    `SELECT EXISTS (
      SELECT 1 FROM information_schema.tables
      WHERE table_schema = $1 AND table_name = $2
    ) AS e`,
    [LEGACY_SCHEMA, TABLE]
  );
  if (!rows[0].e) return;

  await pool.query(`
    INSERT INTO ${TABLE_QUALIFIED} (
      first_name, last_name, country_code, phone, organization, country, city,
      email, password_hash, education, academic_degree, years_experience, certification_no,
      specializations, methodologies, languages, currency, full_session_price, short_session_price,
      video_chat, chat_routers_builder, group_facilitator, profile_photo_base64
    )
    SELECT
      first_name, last_name, country_code, phone, organization, country, city,
      email, password_hash, education, academic_degree, years_experience, certification_no,
      specializations, methodologies, languages, currency, full_session_price, short_session_price,
      video_chat, chat_routers_builder, group_facilitator, profile_photo_base64
    FROM "${LEGACY_SCHEMA}"."${TABLE}" AS l
    WHERE NOT EXISTS (
      SELECT 1 FROM ${TABLE_QUALIFIED} AS p WHERE lower(p.email) = lower(l.email)
    )
  `);

  await pool.query(`DROP TABLE IF EXISTS "${LEGACY_SCHEMA}"."${TABLE}" CASCADE`);
  await pool.query(`DROP SCHEMA IF EXISTS "${LEGACY_SCHEMA}" CASCADE`);
}

export async function ensureSchema(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${TABLE_QUALIFIED} (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      country_code TEXT NOT NULL,
      phone TEXT NOT NULL,
      organization TEXT,
      country TEXT NOT NULL,
      city TEXT,
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      education TEXT NOT NULL,
      academic_degree TEXT NOT NULL,
      years_experience TEXT NOT NULL,
      certification_no TEXT,
      specializations TEXT[] NOT NULL DEFAULT '{}',
      methodologies TEXT[] NOT NULL DEFAULT '{}',
      languages TEXT[] NOT NULL DEFAULT '{}',
      currency TEXT,
      full_session_price NUMERIC,
      short_session_price NUMERIC,
      video_chat BOOLEAN NOT NULL DEFAULT false,
      chat_routers_builder BOOLEAN NOT NULL DEFAULT false,
      group_facilitator BOOLEAN NOT NULL DEFAULT false,
      profile_photo_base64 TEXT
    )
  `);
  await pool.query(
    `CREATE UNIQUE INDEX IF NOT EXISTS therapist_registrations_email_uid ON ${TABLE_QUALIFIED} (lower(email))`
  );
  await migrateLegacyHebrewSchema(pool);
}
