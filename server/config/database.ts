import dotenv from 'dotenv';
import sql from 'mssql';
import mysql from 'mysql2/promise';
import { Pool } from 'pg';

// Load environment variables
dotenv.config();

const dbDriver = process.env.DB_DRIVER || 'mysql';

console.log('📊 Database Driver:', dbDriver);
console.log('🔌 Connection Details:', {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// SQL Server Configuration
const sqlConfig = {
  server: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '1433'),
  database: process.env.DB_NAME || 'shopez_db',
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER || 'sa',
      password: process.env.DB_PASSWORD || 'password',
    },
  },
  options: {
    encrypt: process.env.NODE_ENV === 'production',
    trustServerCertificate: true,
  },
};

// PostgreSQL Configuration
const pgConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'shopez_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
};

// MySQL Configuration
const mysqlConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  database: process.env.DB_NAME || 'shopez',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool: any;

export async function initializeDatabase() {
  try {
    if (dbDriver === 'mssql') {
      pool = new sql.ConnectionPool(sqlConfig);
      await pool.connect();
      console.log('✅ Connected to SQL Server');
    } else if (dbDriver === 'pg') {
      pool = new Pool(pgConfig);
      await pool.query('SELECT NOW()');
      console.log('✅ Connected to PostgreSQL');
    } else if (dbDriver === 'mysql') {
      pool = mysql.createPool(mysqlConfig);
      const connection = await pool.getConnection();
      await connection.ping();
      connection.release();
      console.log('✅ Connected to MySQL');
    }
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    throw error;
  }
}

export async function executeQuery(query: string, params?: any[]) {
  try {
    if (dbDriver === 'mssql') {
      const request = pool.request();
      if (params) {
        params.forEach((param, index) => {
          request.input(`param${index}`, param);
        });
      }
      const result = await request.query(query);
      return result.recordset;
    } else if (dbDriver === 'pg') {
      const result = await pool.query(query, params);
      return result.rows;
    } else if (dbDriver === 'mysql') {
      const connection = await pool.getConnection();
      try {
        const [rows] = await connection.execute(query, params || []);
        return rows;
      } finally {
        connection.release();
      }
    }
  } catch (error) {
    console.error('Query execution error:', error);
    throw error;
  }
}

export async function closeDatabase() {
  if (dbDriver === 'mssql' && pool) {
    await pool.close();
  } else if (dbDriver === 'pg' && pool) {
    await pool.end();
  } else if (dbDriver === 'mysql' && pool) {
    await pool.end();
  }
}

export { pool };
