# 🛠️ E2-M7 Ejercicio
## Lectura de Datos y Consultas Seguras 🛡️

### Objetivo: Aprender a ejecutar consultas SELECT para leer datos desde una base de datos PostgreSQL utilizando Node.js. El ejercicio se centrará en dos casos de uso comunes: obtener múltiples registros y buscar un registro específico de forma segura, introduciendo el concepto de consultas parametrizadas para prevenir ataques de inyección SQL.

## Prerrequisitos:

    Tener la conexión a tu base de datos configurada como en el ejercicio anterior.

    Necesitas una tabla usuarios con algunos datos. Conéctate a tu base de datos usando una herramienta como DBeaver, pgAdmin, o psql y ejecuta las siguientes sentencias SQL para crear y poblar la tabla:

    -- Crear la tabla de usuarios
    CREATE TABLE usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100),
        email VARCHAR(100) UNIQUE NOT NULL
    );

    -- Insertar algunos datos de ejemplo
    INSERT INTO usuarios (nombre, email) VALUES
    ('Ana García', 'ana.garcia@example.com'),
    ('Luis Fernández', 'luis.fernandez@example.com'),
    ('Sofía Martínez', 'sofia.martinez@example.com');

     

## Instrucciones:

Parte 1: Obtener Todos los Usuarios

En esta parte, ejecutarás una consulta simple para traer todos los registros de tu nueva tabla.

    Configuración: En un nuevo archivo (ej: app.js), importa el pool de conexiones que configuraste en el ejercicio anterior.

    Crear una Función Asíncrona: Define una función async llamada obtenerUsuarios.

    Ejecutar la Consulta: Dentro de un bloque try...catch, utiliza el método pool.query() para ejecutar la consulta. La promesa devolverá un objeto con los resultados.

    const resultado = await pool.query('SELECT * FROM usuarios');

     

    Mostrar los Resultados: Los datos que buscas se encuentran en la propiedad rows del objeto resultado. Imprime resultado.rows en la consola.

    Manejar Errores: En el bloque catch, captura cualquier posible error y muéstralo en la consola.

    Llama a tu función obtenerUsuarios() para ejecutarla.

Parte 2: Búsqueda Segura de un Usuario por Email

Buscar usando datos que provienen de un usuario (como un email) requiere una atención especial para evitar vulnerabilidades de seguridad.

    El Riesgo: Inyección SQL. Si construyeras una consulta concatenando strings ('SELECT * FROM usuarios WHERE email = ' + emailDelUsuario), un atacante podría ingresar un texto malicioso que altere la consulta, permitiéndole robar o borrar datos. Nunca hagas esto.

    La Solución: Consultas Parametrizadas. La forma correcta es pasar la consulta y los valores por separado. El driver pg se encarga de combinarlos de forma segura.

    Crear una Función de Búsqueda: Define una nueva función async llamada obtenerUsuarioPorEmail que acepte email como parámetro.

    Definir la Consulta y los Valores:

        La consulta SQL debe usar un marcador de posición, como $1, en lugar del valor directo.

        Los valores que reemplazarán a los marcadores de posición se pasan en un array.

        const consulta = 'SELECT * FROM usuarios WHERE email = $1';
        const valores = [email];

         

    Ejecutar la Consulta Segura: Llama a pool.query() pasándole tanto la consulta como el array de valores.

    const resultado = await pool.query(consulta, valores);

     

    Mostrar el Resultado: Imprime resultado.rows en la consola. Si se encontró un usuario, el array contendrá un solo objeto. Si no, estará vacío.

    Prueba la Función: Llama a obtenerUsuarioPorEmail() con un email que exista en tu tabla y luego con uno que no exista para ver ambos resultados.
