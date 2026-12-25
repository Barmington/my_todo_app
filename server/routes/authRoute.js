import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/db.js'; //Set up db.js to stop error
import requireAuth from '../middleware/authMiddleware.js';

const router = express.Router();

// Register user
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, firstname, lastname } = req.body;

    if (!username || !email || !password || !firstname || !lastname) {
      return res.status(400).json({
        message: 'All fields are required',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users (firstname, lastname, username, email, password )
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, firstname, lastname, username, email`,
      [firstname, lastname, username, email, hashedPassword],
    );

    return res.status(201).json({
      message: 'User registered successfully',
      user: result.rows[0],
    });
  } catch (error) {
    console.error('Registration backend error:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Email or username already exists',
      });
    }

    return res.status(500).json({
      message: 'Registration failed',
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required',
      });
    }

    // Find user in PostgreSQL
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [
      username,
    ]);

    if (result.rows.length === 0) {
      console.log('Login failed: User not found');

      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const user = result.rows[0];

    // Compare password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      console.log('Login failed: Password mismatch');

      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    // Create user session
    req.session.regenerate(err => {
      if (err) return next(err);

      req.session.userId = user.id;

      return res.status(200).json({
        message: 'Login successful',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
        },
      });
    });
  } catch (error) {
    console.error('LOGIN ERROR:', error.message);
    console.error('ERROR STACK:', error.stack);

    return res.status(500).json({
      message: 'Login failed',
    });
  }
});

// Get currently authenticated user
router.get('/me', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, username, email, firstname, lastname
       FROM users
       WHERE id = $1`,
      [req.session.userId],
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: 'User no longer exists',
      });
    }

    return res.status(200).json({
      user: result.rows[0],
    });
  } catch (error) {
    console.error('Error fetching user:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

// Logout user
router.post('/logout', (req, res) => {
  req.session.destroy(error => {
    if (error) {
      return res.status(500).json({
        message: 'Logout failed',
      });
    }

    res.clearCookie('sid');

    res.json({
      message: 'Logged out successfully',
    });
  });
});

export default router;
