import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import { PRODUCTS } from '../src/constants';

dotenv.config();

const dbDriver = process.env.DB_DRIVER || 'mysql';

async function seedDatabase() {
  console.log('Connecting to database...');
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3307'), // their .env uses 3307
    database: process.env.DB_NAME || 'shopez',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'Poojaamit123#', // from their .env
  });

  try {
    const connection = await pool.getConnection();
    
    console.log('Dropping old Products table if it exists...');
    await connection.execute('DROP TABLE IF EXISTS Products');
    
    console.log('Creating new Products table...');
    await connection.execute(`
      CREATE TABLE Products (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        description TEXT,
        features JSON,
        colors JSON,
        images JSON,
        category VARCHAR(100) NOT NULL,
        rating DECIMAL(3, 2),
        reviews INT DEFAULT 0,
        stock INT DEFAULT 0,
        isBestseller BOOLEAN DEFAULT FALSE,
        badge VARCHAR(100),
        dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
        dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_category (category),
        INDEX idx_name (name)
      )
    `);

    console.log('Inserting sample products...');
    for (const product of PRODUCTS) {
      const query = `
        INSERT INTO Products (id, name, price, description, features, colors, images, category, rating, reviews, stock, isBestseller, badge)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      await connection.execute(query, [
        product.id,
        product.name,
        product.price,
        product.description,
        JSON.stringify(product.features),
        JSON.stringify(product.colors),
        JSON.stringify(product.images),
        product.category,
        product.rating,
        product.reviews,
        product.stock,
        product.isBestseller ? 1 : 0,
        product.badge || null
      ]);
    }

    console.log('Successfully seeded Products table!');
    connection.release();
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    pool.end();
  }
}

seedDatabase();
