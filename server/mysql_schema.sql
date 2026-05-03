-- Shop-ez Database Schema for MySQL
-- Run this in your MySQL client after creating the database

-- Users Table
CREATE TABLE IF NOT EXISTS Users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  address TEXT,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);npm warn deprecated node-domexception@1.0.0: Use your platform's native DOMException instead

-- Products Table
CREATE TABLE IF NOT EXISTS Products (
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
);

-- Orders Table
CREATE TABLE IF NOT EXISTS Orders (
  id VARCHAR(36) PRIMARY KEY,
  userId VARCHAR(36) NOT NULL,
  items JSON NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'delivered', 'cancelled')),
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  address TEXT NOT NULL,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_userId (userId),
  INDEX idx_status (status)
);

-- Order Items Table (optional - for detailed order tracking)
CREATE TABLE IF NOT EXISTS OrderItems (
  id VARCHAR(36) PRIMARY KEY,
  orderId VARCHAR(36),
  productId VARCHAR(36),
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- API Logs Table
CREATE TABLE IF NOT EXISTS ApiLogs (
  id VARCHAR(36) PRIMARY KEY,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  method VARCHAR(10) NOT NULL,
  endpoint VARCHAR(255) NOT NULL,
  status INT NOT NULL,
  userId VARCHAR(36),
  INDEX idx_timestamp (timestamp)
);

-- Security Incidents Table
CREATE TABLE IF NOT EXISTS SecurityIncidents (
  id VARCHAR(36) PRIMARY KEY,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  type VARCHAR(50) NOT NULL,
  severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  details TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('resolved', 'investigating', 'open')),
  INDEX idx_timestamp (timestamp),
  INDEX idx_status (status)
);

-- Sample data will be added through the API backend
