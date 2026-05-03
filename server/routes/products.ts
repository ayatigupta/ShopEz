import express, { Request, Response } from 'express';
import { executeQuery } from '../config/database';

const router = express.Router();

// Helper function to parse JSON fields
const parseProductData = (product: any) => {
  return {
    ...product,
    features: typeof product.features === 'string' ? JSON.parse(product.features || '[]') : product.features || [],
    colors: typeof product.colors === 'string' ? JSON.parse(product.colors || '[]') : product.colors || [],
    images: typeof product.images === 'string' ? JSON.parse(product.images || '[]') : product.images || [],
    rating: parseFloat(product.rating) || 0,
    isBestseller: product.isBestseller ? true : false,
  };
};

// Get all products
router.get('/', async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const search = req.query.search as string;

    let query = 'SELECT * FROM Products WHERE 1=1';
    const params: any[] = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const products = await executeQuery(query, params);
    const parsedProducts = products.map(parseProductData);
    res.json(parsedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM Products WHERE id = ?';
    const products = await executeQuery(query, [id]);

    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(products[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Get categories
router.get('/categories/list', async (req: Request, res: Response) => {
  try {
    const query = 'SELECT DISTINCT category FROM Products';
    const results: any = await executeQuery(query);
    const categories = results.map((r: any) => ({ 
      id: r.category, 
      name: r.category,
      image: '' 
    }));
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;
