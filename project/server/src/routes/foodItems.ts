import express, { Request, Response } from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all food items (public - no auth required)
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'SELECT * FROM food_items WHERE available = true ORDER BY category, name'
    );

    res.json({ foodItems: result.rows });
  } catch (error) {
    console.error('Get food items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get food item by ID (public - no auth required)
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM food_items WHERE id = $1 AND available = true',
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Food item not found' });
      return;
    }

    res.json({ foodItem: result.rows[0] });
  } catch (error) {
    console.error('Get food item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

