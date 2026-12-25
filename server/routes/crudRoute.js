import express from 'express';
import pool from '../config/db.js'; //Set up db.js to stop error
import requireAuth from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all activity routes
router.use(requireAuth);

// CREATE activity
router.post('/', async (req, res) => {
  try {
    const { description } = req.body;

    // Validate description
    if (!description?.trim()) {
      return res.status(400).json({
        message: 'description is required',
      });
    }

    // Check authentication
    const userId = req.session.userId;

    // Save activity in PostgreSQL
    const result = await pool.query(
      `INSERT INTO todo
       (user_id, description)
       VALUES ($1, $2)
       RETURNING *`,
      [userId, description],
    );

    // Return newly created activity
    res.status(201).json({
      todo: result.rows[0],
    });
  } catch (error) {
    console.error('CREATE ACTIVITY ERROR:', error);

    res.status(500).json({
      message: 'Failed to create activity',
      error: error.message,
    });
  }
});

// READ authenticated user's activities
router.get('/', async (req, res) => {
  try {
    const userId = req.session.userId;

    const result = await pool.query(
      `SELECT * FROM todo
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId],
    );

    console.log('User ID:', userId);
    console.log('Todos:', result.rows);

    return res.status(200).json({
      todos: result.rows,
    });
  } catch (error) {
    console.error('Error fetching todos:', error);

    return res.status(500).json({
      message: 'Failed to fetch todos',
    });
  }
});
// READ a single todo
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM todo
       WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.session.userId],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: 'Todo not found',
      });
    }

    return res.status(200).json({
      todo: result.rows[0],
    });
  } catch (error) {
    console.error('Error fetching todo:', error);

    return res.status(500).json({
      message: 'Failed to fetch todo',
    });
  }
});

// UPDATE activity
router.put('/:id', async (req, res) => {
  try {
    const { description } = req.body;

    if (typeof description !== 'string' || !description.trim()) {
      return res.status(400).json({
        message: 'Description is required',
      });
    }

    const result = await pool.query(
      `UPDATE todo
       SET description = $1
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [description, req.params.id, req.session.userId],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: 'Activity not found',
      });
    }

    res.json({
      todo: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update activity',
    });
  }
});

// DELETE activity
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM todo
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, req.session.userId],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: 'Activity not found',
      });
    }

    res.json({
      message: 'Activity deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete activity',
    });
  }
});

export default router;
