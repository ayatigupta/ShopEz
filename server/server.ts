import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeDatabase } from './config/database';
import productRoutes from './routes/products';
import userRoutes from './routes/users';
import orderRoutes from './routes/orders';
import authRoutes from './routes/auth';

// Debug: Check if routes are imported
console.log('📦 Routes loaded:');
console.log('  - productRoutes:', productRoutes ? '✅' : '❌');
console.log('  - userRoutes:', userRoutes ? '✅' : '❌');
console.log('  - orderRoutes:', orderRoutes ? '✅' : '❌');
console.log('  - authRoutes:', authRoutes ? '✅' : '❌');

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from root directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, res: Response, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Debug: Log all registered routes
app.use((req: Request, res: Response, next) => {
  console.log(`📍 Request to: ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
console.log('🔗 Registering routes...');
app.use('/api/products', productRoutes);
console.log('✅ Products route registered');
app.use('/api/users', userRoutes);
console.log('✅ Users route registered');
app.use('/api/orders', orderRoutes);
console.log('✅ Orders route registered');
app.use('/api/auth', authRoutes);
console.log('✅ Auth route registered');

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Initialize database and start server
async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
      console.log(`🗄️ Database: ${process.env.DB_DRIVER || 'mssql'}\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

export default app;
