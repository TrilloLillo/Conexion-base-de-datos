const { pool } = require('./src/config/db');

async function obtenerUsuarios() {
  try {
    const resultado = await pool.query('SELECT * FROM usuarios');
    console.log('Usuarios:', resultado.rows);
    return resultado.rows;
  } catch (error) {
    console.error('Error al obtener usuarios:', error && error.message ? error.message : error);
    throw error;
  }
}

async function obtenerUsuarioPorEmail(email) {
  try {
    const consulta = 'SELECT * FROM usuarios WHERE email = $1';
    const valores = [email];
    const resultado = await pool.query(consulta, valores);
    console.log(`Resultado búsqueda por email (${email}):`, resultado.rows);
    return resultado.rows;
  } catch (error) {
    console.error('Error al obtener usuario por email:', error && error.message ? error.message : error);
    throw error;
  }
}

async function main() {
  try {
    await obtenerUsuarios();
    // Probar búsqueda con un email que exista en la tabla (ajusta si tu dataset es distinto)
    await obtenerUsuarioPorEmail('ana.garcia@example.com');
    // Probar búsqueda con un email que no existe
    await obtenerUsuarioPorEmail('noexiste@example.com');
  } catch (e) {
    // ya logueado por las funciones
  } finally {
    // Cerrar la pool al final del script
    try {
      await pool.end();
    } catch (e) {
      // Ignorar errores al cerrar la pool
    }
  }
}

if (require.main === module) {
  main();
}

module.exports = { obtenerUsuarios, obtenerUsuarioPorEmail };

//al final igual usé la tabla usuarios.