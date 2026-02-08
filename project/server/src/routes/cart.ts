import express, { Response } from 'express';
import { z } from 'zod';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { AuthRequest } from '../types/index.js';

const router = express.Router();

// Validation schemas
const addToCartSchema = z.object({
  food_item_id: z.string().uuid(),
  quantity: z.number().int().positive().default(1),
});

const updateCartSchema = z.object({
  quantity: z.number().int().positive(),
});

// Get cart items for current user
router.get('/', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT 
        c.id, c.user_id, c.food_item_id, c.quantity, c.created_at, c.updated_at,
        json_build_object(
          'id', f.id,
          'name', f.name,
          'description', f.description,
          'price', f.price,
          'image_url', f.image_url,
          'category', f.category,
          'available', f.available
        ) as food_items
      FROM cart_items c
      JOIN food_items f ON c.food_item_id = f.id
      WHERE c.user_id = $1
      ORDER BY c.created_at DESC`,
      [req.user!.id]
    );

    res.json({ cartItems: result.rows });
  } catch (error) {
    console.error('Get cart items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add item to cart
router.post('/', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { food_item_id, quantity } = addToCartSchema.parse(req.body);

    // Check if item already exists in cart
    const existingItem = await pool.query(
      'SELECT * FROM cart_items WHERE user_id = $1 AND food_item_id = $2',
      [req.user!.id, food_item_id]
    );

    if (existingItem.rows.length > 0) {
      // Update quantity
      const result = await pool.query(
        `UPDATE cart_items 
         SET quantity = quantity + $1, updated_at = NOW() 
         WHERE id = $2 
         RETURNING *`,
        [quantity, existingItem.rows[0].id]
      );

      res.json({ cartItem: result.rows[0] });
    } else {
      // Insert new cart item
      const result = await pool.query(
        `INSERT INTO cart_items (user_id, food_item_id, quantity) 
         VALUES ($1, $2, $3) 
         RETURNING *`,
        [req.user!.id, food_item_id, quantity]
      );

      res.status(201).json({ cartItem: result.rows[0] });
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update cart item quantity
router.patch('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { quantity } = updateCartSchema.parse(req.body);

    const result = await pool.query(
      `UPDATE cart_items 
       SET quantity = $1, updated_at = NOW() 
       WHERE id = $2 AND user_id = $3 
       RETURNING *`,
      [quantity, id, req.user!.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Cart item not found' });
      return;
    }

    res.json({ cartItem: result.rows[0] });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    console.error('Update cart item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete cart item
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM cart_items WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Cart item not found' });
      return;
    }

    res.json({ message: 'Cart item deleted successfully' });
  } catch (error) {
    console.error('Delete cart item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

