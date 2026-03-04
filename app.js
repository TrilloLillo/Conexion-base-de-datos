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
    // Probar inserción de una tarea (Paso 1 del README de tareas)
    await insertarTarea('Nueva Tarea', 'Descripción de la nueva tarea.');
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

//Ejecuta y verifica: Dentro de un bloque try...catch, ejecuta la consulta con pool.query().
async function insertarTarea(titulo, descripcion) {
  try {
    const consulta = 'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)';
    const valores = [titulo, descripcion];
    const resultado = await pool.query(consulta, valores);
    console.log(`Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}.`);
    return resultado;
  } catch (error) {
    console.error('Error al insertar tarea:', error && error.message ? error.message : error);
    throw error;
  }
}

//    Ejecuta y verifica: Llama a pool.query() dentro de un try...catch.

async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
  try {
    const consulta = 'UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3';
    const valores = [nuevoTitulo, nuevaDescripcion, id];
    const resultado = await pool.query(consulta, valores);
    console.log(`Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}.`);
    return resultado;
  } catch (error) {
    console.error('Error al actualizar tarea:', error && error.message ? error.message : error);
    throw error;
  }
}

//   Ejecuta y verifica: Llama a pool.query() dentro de un try...catch.
async function eliminarTarea(id) {
  try {
    const consulta = 'DELETE FROM tareas WHERE id = $1';
    const valores = [id];
    const resultado = await pool.query(consulta, valores);
    console.log(`Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}.`);
    return resultado;
  } catch (error) {
    console.error('Error al eliminar tarea:', error && error.message ? error.message : error);
    throw error;
  }
}

// Nota: no ejecutar main() automáticamente aquí — mantener la ejecución sólo cuando se invoque directamente
module.exports = { obtenerUsuarios, obtenerUsuarioPorEmail, insertarTarea, actualizarTarea, eliminarTarea };

async function realizarTransferencia(cuentaOrigenId, cuentaDestinoId, monto) {
  let client;
  try {
    client = await pool.connect();
    await client.query('BEGIN');

    // Resta el saldo de la cuenta origen
    const restaConsulta = 'UPDATE cuentas SET saldo = saldo - $1 WHERE id = $2';
    await client.query(restaConsulta, [monto, cuentaOrigenId]);

    // Suma el saldo a la cuenta destino
    const sumaConsulta = 'UPDATE cuentas SET saldo = saldo + $1 WHERE id = $2';
    await client.query(sumaConsulta, [monto, cuentaDestinoId]);

    await client.query('COMMIT');
    console.log(`Transferencia de ${monto} de cuenta ${cuentaOrigenId} a ${cuentaDestinoId} completada.`);
  } catch (error) {
    try {
      if (client) await client.query('ROLLBACK');
    } catch (rbErr) {
      // ignorar error de rollback
    }
    console.error('Error en la transferencia. Se realizó ROLLBACK:', error && error.message ? error.message : error);
    throw error;
  } finally {
    if (client) client.release();
  }
}

module.exports.realizarTransferencia = realizarTransferencia;
