import express, { Response } from 'express';
import { z } from 'zod';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { AuthRequest } from '../types/index.js';

const router = express.Router();

// Validation schema
const addressSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address_line1: z.string().min(1, 'Address line 1 is required'),
  address_line2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zip_code: z.string().min(5, 'Valid zip code is required'),
  is_default: z.boolean().default(false),
});

// Get all addresses for current user
router.get('/', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'SELECT * FROM addresses WHERE user_id = $1 ORDER BY is_default DESC, created_at DESC',
      [req.user!.id]
    );

    res.json({ addresses: result.rows });
  } catch (error) {
    console.error('Get addresses error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get address by ID
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM addresses WHERE id = $1 AND user_id = $2',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Address not found' });
      return;
    }

    res.json({ address: result.rows[0] });
  } catch (error) {
    console.error('Get address error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new address
router.post('/', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data = addressSchema.parse(req.body);

    // If this is set as default, unset other defaults
    if (data.is_default) {
      await pool.query(
        'UPDATE addresses SET is_default = false WHERE user_id = $1',
        [req.user!.id]
      );
    }

    const result = await pool.query(
      `INSERT INTO addresses 
       (user_id, full_name, phone, address_line1, address_line2, city, state, zip_code, is_default) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
       RETURNING *`,
      [
        req.user!.id,
        data.full_name,
        data.phone,
        data.address_line1,
        data.address_line2 || null,
        data.city,
        data.state,
        data.zip_code,
        data.is_default,
      ]
    );

    res.status(201).json({ address: result.rows[0] });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    console.error('Create address error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update address
router.patch('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const data = addressSchema.parse(req.body);

    // If this is set as default, unset other defaults
    if (data.is_default) {
      await pool.query(
        'UPDATE addresses SET is_default = false WHERE user_id = $1 AND id != $2',
        [req.user!.id, id]
      );
    }

    const result = await pool.query(
      `UPDATE addresses 
       SET full_name = $1, phone = $2, address_line1 = $3, address_line2 = $4, 
           city = $5, state = $6, zip_code = $7, is_default = $8, updated_at = NOW()
       WHERE id = $9 AND user_id = $10 
       RETURNING *`,
      [
        data.full_name,
        data.phone,
        data.address_line1,
        data.address_line2 || null,
        data.city,
        data.state,
        data.zip_code,
        data.is_default,
        id,
        req.user!.id,
      ]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Address not found' });
      return;
    }

    res.json({ address: result.rows[0] });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    console.error('Update address error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete address
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM addresses WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Address not found' });
      return;
    }

    res.json({ message: 'Address deleted successfully' });
  } catch (error) {
    console.error('Delete address error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

