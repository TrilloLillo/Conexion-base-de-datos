// Leer variables desde .env manualmente (sin depender de dotenv)
const fs = require('fs');
const path = require('path');
const envPath = path.resolve(__dirname, '../../.env');
try {
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    content.split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
      if (m) {
        // quitar comillas alrededor del valor si existen
        process.env[m[1]] = m[2].replace(/^"|"$|^'|'$/g, '');
      }
    });
  }
} catch (err) {
  // no bloquear si el fallback falla
}
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URI,
});

const testConnection = async () => {
  let client;
  try {
    client = await pool.connect();
    await client.query('SELECT NOW()');
    console.log('Conexión a la base de datos exitosa.');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error && error.message ? error.message : error);
  } finally {
    if (client) client.release();
  }
};

// Ejecuta la prueba sólo si este archivo se ejecuta directamente
if (require.main === module) {
  testConnection();
}

module.exports = { testConnection, pool };

//el copilot me ayudo porque yo tenia una cosa mas corta y como que le dije por favor ayuda, ahora tengo mil lineas de codigo.