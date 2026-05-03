const { Pool } = require("pg");

const isProduction =
  process.env.DATABASE_URL?.includes("cloudsql") ||
  process.env.NODE_ENV === "production";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isProduction
    ? { rejectUnauthorized: false } // ✅ for GCP
    : false, // ✅ for local
});

module.exports = pool;
