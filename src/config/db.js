const { Pool } = require("pg");

const DATABASE_URI = process.env.DATABASE_URI

const pool = new Pool({
  connectionString: DATABASE_URI,
  // user: "postgres",
  // password: "se introduce el password real",
  // database: "veterinary2",
  // host: "localhost",
  // port: 5432,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

module.exports = { pool };



