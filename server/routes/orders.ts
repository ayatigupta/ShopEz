import express, { Request, Response } from 'express';
import { executeQuery } from '../config/database';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Get user orders
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const query = `
      SELECT o.id, o.userId, o.total, o.status, o.date, o.address
      FROM Orders o
      WHERE o.userId = ?
      ORDER BY o.date DESC
    `;
    const orders = await executeQuery(query, [req.user.id]);
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Create order
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { items, total, address } = req.body;
    const orderId = uuidv4();

    const query = `
      INSERT INTO Orders (id, userId, total, status, date, address, items)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await executeQuery(query, [
      orderId,
      req.user.id,
      total,
      'pending',
      new Date().toISOString(),
      address,
      JSON.stringify(items),
    ]);

    res.status(201).json({
      id: orderId,
      userId: req.user.id,
      items,
      total,
      status: 'pending',
      date: new Date().toISOString(),
      address,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get order details
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const query = 'SELECT * FROM Orders WHERE id = ? AND userId = ?';
    const orders = await executeQuery(query, [id, req.user.id]);

    if (orders.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(orders[0]);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

export default router;
