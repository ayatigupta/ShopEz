const mysql = require('mysql2/promise');

async function test() {
  const pool = mysql.createPool({
    host: 'localhost',
    port: 3307,
    database: 'shopez',
    user: 'root',
    password: 'Poojaamit123#',
  });

  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('DESCRIBE Users');
    console.log(rows);
    connection.release();
  } catch (error) {
    console.error('Error:', error);
  } finally {
    pool.end();
  }
}

test();
