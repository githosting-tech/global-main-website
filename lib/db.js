import mysql from "mysql2/promise";

const TRANSIENT_CODES = new Set([
  "ECONNRESET",
  "PROTOCOL_CONNECTION_LOST",
  "EPIPE",
  "ETIMEDOUT",
  "ECONNREFUSED",
]);

function createDbPool() {
  const rawPool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 30000,
    queueLimit: 0,
    connectTimeout: 10000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
  });

  const wrapRetry = (method) => {
    const orig = rawPool[method].bind(rawPool);
    rawPool[method] = async (...args) => {
      try {
        return await orig(...args);
      } catch (err) {
        if (err && TRANSIENT_CODES.has(err.code)) {
          return await orig(...args);
        }
        throw err;
      }
    };
  };

  wrapRetry("execute");
  wrapRetry("query");

  return rawPool;
}

const pool = globalThis.__bgiemDbPool ?? createDbPool();

if (process.env.NODE_ENV !== "production") {
  globalThis.__bgiemDbPool = pool;
}

export default pool;
