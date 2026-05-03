-- Shop-ez Database Schema
-- This schema works with SQL Server, PostgreSQL, and MySQL

-- Users Table
CREATE TABLE Users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  address TEXT,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE Products (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  features TEXT, -- JSON array stored as text
  colors TEXT,   -- JSON array stored as text
  images TEXT,   -- JSON array stored as text
  category VARCHAR(100) NOT NULL,
  rating DECIMAL(3, 2),
  reviews INT DEFAULT 0,
  stock INT DEFAULT 0,
  isBestseller BOOLEAN DEFAULT FALSE,
  badge VARCHAR(100),
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_name (name)
);

-- Orders Table
CREATE TABLE Orders (
  id VARCHAR(36) PRIMARY KEY,
  userId VARCHAR(36) NOT NULL,
  items TEXT NOT NULL, -- JSON array stored as text
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'delivered', 'cancelled')),
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  address TEXT NOT NULL,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateUpdated DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_status (status)
);

-- Order Items Table (optional - for better structure)
CREATE TABLE OrderItems (
  id VARCHAR(36) PRIMARY KEY,
  orderId VARCHAR(36) NOT NULL,
  productId VARCHAR(36) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  dateCreated DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (orderId) REFERENCES Orders(id) ON DELETE CASCADE,
  FOREIGN KEY (productId) REFERENCES Products(id) ON DELETE SET NULL
);

-- API Logs Table
CREATE TABLE ApiLogs (
  id VARCHAR(36) PRIMARY KEY,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  method VARCHAR(10) NOT NULL,
  endpoint VARCHAR(255) NOT NULL,
  status INT NOT NULL,
  userId VARCHAR(36),
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE SET NULL,
  INDEX idx_timestamp (timestamp)
);

-- Security Incidents Table
CREATE TABLE SecurityIncidents (
  id VARCHAR(36) PRIMARY KEY,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  type VARCHAR(50) NOT NULL,
  severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  details TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('resolved', 'investigating', 'open')),
  INDEX idx_timestamp (timestamp),
  INDEX idx_status (status)
);

-- Add sample data
INSERT INTO Users VALUES
('1', 'admin@example.com', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'Admin User', 'admin', NULL, DEFAULT, DEFAULT),
('2', 'user@example.com', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'John Doe', 'user', NULL, DEFAULT, DEFAULT);
