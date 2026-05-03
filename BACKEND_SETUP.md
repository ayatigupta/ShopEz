# Shop-Ez Backend & Database Setup Guide

## 📋 Table of Contents
1. [Database Setup](#database-setup)
2. [Backend Configuration](#backend-configuration)
3. [Running the Application](#running-the-application)
4. [API Endpoints](#api-endpoints)
5. [Frontend Integration](#frontend-integration)
6. [Troubleshooting](#troubleshooting)

---

## 🗄️ Database Setup

### Prerequisites
Choose one of the following SQL databases:
- **SQL Server** (Recommended for Windows)
- **PostgreSQL** (Cross-platform)
- **MySQL** (Cross-platform)

### Option 1: SQL Server Setup (Windows)

1. **Install SQL Server Express**
   - Download from: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
   - Choose "Express" edition (free)
   - Install with default settings
   - Note your SA password

2. **Create Database**
   - Open SQL Server Management Studio
   - Connect to your server
   - Run the SQL script: `server/schema.sql`

3. **Update .env file**
   ```
   DB_DRIVER=mssql
   DB_HOST=localhost
   DB_PORT=1433
   DB_USER=sa
   DB_PASSWORD=YourPassword123!
   DB_NAME=shopez_db
   ```

### Option 2: PostgreSQL Setup

1. **Install PostgreSQL**
   - Download from: https://www.postgresql.org/download/
   - Remember your postgres password

2. **Create Database**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE shopez_db;
   
   # Run schema
   \c shopez_db
   \i server/schema.sql
   ```

3. **Update .env file**
   ```
   DB_DRIVER=pg
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=shopez_db
   ```

### Option 3: MySQL Setup

1. **Install MySQL**
   - Download from: https://www.mysql.com/downloads/
   - Remember your root password

2. **Create Database**
   ```bash
   # Connect to MySQL
   mysql -u root -p
   
   # Create database
   CREATE DATABASE shopez_db;
   USE shopez_db;
   
   # Run schema
   source server/schema.sql;
   ```

3. **Update .env file**
   ```
   DB_DRIVER=mysql
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=shopez_db
   ```

---

## ⚙️ Backend Configuration

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File
Copy `.env.example` to `.env` and update with your database credentials:
```bash
cp .env.example .env
```

### 3. Verify Configuration
```bash
# Check database connection
npm run dev:backend
```

You should see: `✅ Connected to [Database Type]`

---

## 🚀 Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Frontend Only
```bash
npm run dev:frontend
```

### Backend Only
```bash
npm run dev:backend
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register
  Body: { email, password, name }
  
POST /api/auth/login
  Body: { email, password }
```

### Products
```
GET /api/products                    # Get all products
GET /api/products?category=food     # Filter by category
GET /api/products?search=pizza      # Search products
GET /api/products/:id               # Get single product
GET /api/products/categories/list   # Get all categories
```

### Users (Requires Auth Token)
```
GET /api/users/profile              # Get user profile
PUT /api/users/profile              # Update profile
  Body: { name, address }
```

### Orders (Requires Auth Token)
```
GET /api/orders                     # Get user's orders
POST /api/orders                    # Create new order
  Body: { items, total, address }
GET /api/orders/:id                 # Get order details
```

### Health Check
```
GET /api/health                     # Check backend status
```

---

## 🔗 Frontend Integration

### Using the API Client

The frontend already has `src/services/apiClient.ts` configured. Use it like this:

```typescript
import apiClient from '@/services/apiClient';

// Register
const user = await apiClient.register('user@example.com', 'password123', 'John Doe');

// Login
const user = await apiClient.login('user@example.com', 'password123');

// Get Products
const products = await apiClient.getProducts('food', 'pizza');

// Create Order
const order = await apiClient.createOrder(
  [{ productId: '1', quantity: 2, price: 99.99 }],
  199.98,
  '123 Main St, City, State'
);

// Check Authentication
if (apiClient.isAuthenticated()) {
  // User is logged in
}
```

### Environment Variables
Frontend reads API URL from:
- `VITE_API_URL` environment variable
- Defaults to `http://localhost:5000`

Update in `.env`:
```
VITE_API_URL=http://localhost:5000
```

---

## 🔧 Troubleshooting

### Database Connection Fails
```
Error: "Failed to connect to database"
```
**Solutions:**
1. Verify database server is running
2. Check credentials in `.env`
3. Ensure database exists
4. Try connecting manually with database client
5. Check firewall settings

### Port Already in Use
```
Error: "Port 5000 already in use"
```
**Solutions:**
1. Kill process using port 5000:
   - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID>`
   - Mac/Linux: `lsof -i :5000` then `kill -9 <PID>`
2. Or change PORT in `.env`

### Token Expired Error
```
Error: "Invalid token"
```
**Solutions:**
1. Clear localStorage: `localStorage.clear()`
2. Login again
3. Check `JWT_SECRET` in `.env`

### CORS Errors
```
Error: "Access to XMLHttpRequest blocked by CORS policy"
```
**Solutions:**
1. Ensure backend is running
2. Check `FRONTEND_URL` in `.env` matches your frontend URL
3. Clear browser cache and restart dev servers

### Database Schema Issues
```
Error: "Table not found"
```
**Solutions:**
1. Run schema script again: Check `server/schema.sql`
2. Verify you're using correct database
3. Ensure all tables created successfully

---

## 📚 Next Steps

1. **Connect Frontend Views** - Update view components to use `apiClient`
2. **Add More Endpoints** - Extend API routes as needed
3. **Add Validation** - Validate inputs on backend
4. **Add Authentication UI** - Build login/register pages
5. **Deploy** - Set up production database and server

---

## 🔐 Security Notes

⚠️ **Important for Production:**
- Change `JWT_SECRET` to a strong random string
- Use environment-specific `.env` files
- Enable HTTPS
- Add rate limiting
- Implement request validation
- Use password hashing (already implemented)
- Add CORS restrictions
- Implement input sanitization

---

## 📞 Support

For issues or questions:
1. Check this guide
2. Review server logs
3. Check database logs
4. Test endpoints with Postman or curl

Happy coding! 🎉
