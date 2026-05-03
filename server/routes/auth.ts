import express, { Request, Response } from 'express';
import { executeQuery } from '../config/database';
import { generateToken } from '../middleware/auth';
import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

const router = express.Router();

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    // Check if user exists
    const existingUsers: any = await executeQuery('SELECT user_id FROM Users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = hashPassword(password);

    const query = `
      INSERT INTO Users (email, password, name, role)
      VALUES (?, ?, ?, ?)
    `;

    const result: any = await executeQuery(query, [
      email,
      hashedPassword,
      name,
      'customer',
    ]);

    const userId = (result.insertId || Math.floor(Math.random() * 10000)).toString();

    const token = generateToken(userId, email, 'customer');

    res.status(201).json({
      id: userId,
      email,
      name,
      role: 'customer',
      token,
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const query = 'SELECT user_id as id, email, name, password, role FROM Users WHERE email = ?';
    const users: any = await executeQuery(query, [email]);

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = users[0];
    const isValidPassword = user.password === password || verifyPassword(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user.id.toString(), user.email, user.role);

    res.json({
      id: user.id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      token,
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

export default router;
