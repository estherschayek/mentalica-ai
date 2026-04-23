import "dotenv/config";
import { createPool, SCHEMA, TABLE } from "../src/db.js";

const pool = createPool();
try {
  const count = await pool.query(`SELECT COUNT(*)::int AS n FROM ${SCHEMA}.${TABLE}`);
  const n = count.rows[0].n;
  console.log(`Table: ${SCHEMA}.${TABLE}`);
  console.log(`Row count: ${n}`);
  if (n > 0) {
    const rows = await pool.query(
      `SELECT id, created_at, first_name, last_name, left(email, 3) || '…' AS email_hint
       FROM ${SCHEMA}.${TABLE}
       ORDER BY id DESC
       LIMIT 10`
    );
    console.log("Latest rows:", JSON.stringify(rows.rows, null, 2));
  } else {
    console.log("No rows yet. Submit the form with backend running, or check API errors in Network tab.");
  }
} catch (e) {
  console.error("Query failed:", e.message);
  if (e.code) console.error("code:", e.code);
  process.exitCode = 1;
} finally {
  await pool.end();
}
