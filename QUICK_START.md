# Quick Start - Connect Your Frontend to Backend

## ⚡ 5-Minute Setup

1. **Copy .env file**
   ```bash
   cp .env.example .env
   ```

2. **Update database credentials in .env** (pick one database type)

3. **Create your database and run schema** (`server/schema.sql`)

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start both frontend & backend**
   ```bash
   npm run dev
   ```

✅ Done! Frontend runs at `http://localhost:3000` and Backend at `http://localhost:5000`

---

## 📱 Using API in Your Components

### Example: Update ProductList to fetch from backend

```typescript
import { useEffect, useState } from 'react';
import apiClient from '@/services/apiClient';

export function ProductListView() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await apiClient.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

---

## 🔑 Database Types Supported

| Database | Driver | Port | Setup Difficulty |
|----------|--------|------|----------|
| SQL Server | mssql | 1433 | Easy (Windows) |
| PostgreSQL | pg | 5432 | Medium (Cross-platform) |
| MySQL | mysql | 3306 | Easy (Cross-platform) |

---

## 🔍 Testing Your API

### Using curl
```bash
# Get all products
curl http://localhost:5000/api/products

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123","name":"John"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'
```

### Using Postman
1. Download Postman: https://www.postman.com/downloads/
2. Import API collection or manually create requests
3. Test each endpoint

---

## 🛠️ Common Script Commands

```bash
npm run dev              # Run frontend + backend together
npm run dev:frontend    # Frontend only (Vite)
npm run dev:backend     # Backend only (Express)
npm run build           # Build for production
npm run lint            # Check TypeScript
npm start               # Start backend (production)
```

---

## 🚨 Quick Troubleshooting

**Backend won't start?**
- Check `.env` file exists
- Verify database is running
- Try: `npm install` then `npm run dev:backend`

**Can't connect to database?**
- Verify database server is running
- Check credentials in `.env`
- Ensure database was created with schema

**CORS errors on frontend?**
- Make sure backend is running on port 5000
- Check `FRONTEND_URL` in `.env` matches http://localhost:3000

**Need more help?** 
→ See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for detailed documentation

---

## ✨ Next: Connect Frontend Views

Use `apiClient` in your React components to:
- ✅ Fetch products
- ✅ Handle user authentication
- ✅ Create and retrieve orders
- ✅ Manage user profile

Example components ready to be updated:
- `Home.tsx` - Show featured products from API
- `Auth.tsx` - Register/login with backend
- `ProductList.tsx` - Fetch all products
- `Cart.tsx` - Sync cart to backend
- `Checkout.tsx` - Create orders

Happy coding! 🎉
