const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const router = express.Router();

// チーム一覧取得
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM teams ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// チーム作成
router.post('/', async (req, res) => {
  const { team_name, school_name, children_count, adults_count } = req.body;
  const id = uuidv4();
  
  // バリデーション
  if (!team_name || children_count === undefined || adults_count === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  try {
    const result = await pool.query(
      `INSERT INTO teams (id, team_name, school_name, children_count, adults_count)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [id, team_name, school_name, children_count, adults_count]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// チーム情報取得
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query(
      'SELECT * FROM teams WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// チーム更新
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { team_name, school_name, children_count, adults_count } = req.body;
  
  try {
    const result = await pool.query(
      `UPDATE teams 
       SET team_name = COALESCE($2, team_name),
           school_name = COALESCE($3, school_name),
           children_count = COALESCE($4, children_count),
           adults_count = COALESCE($5, adults_count),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, team_name, school_name, children_count, adults_count]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
