const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const router = express.Router();

// スコア記録
router.post('/', async (req, res) => {
  const { participant_id, item_type, points } = req.body;
  const id = uuidv4();
  
  try {
    const result = await pool.query(
      `INSERT INTO scores (id, participant_id, item_type, points, created_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING *`,
      [id, participant_id, item_type, points]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 参加者のスコア一覧
router.get('/participant/:participant_id', async (req, res) => {
  const { participant_id } = req.params;
  
  try {
    const result = await pool.query(
      `SELECT * FROM scores WHERE participant_id = $1 ORDER BY created_at DESC`,
      [participant_id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 参加者の合計スコア
router.get('/total/:participant_id', async (req, res) => {
  const { participant_id } = req.params;
  
  try {
    const result = await pool.query(
      `SELECT SUM(points) as total_points FROM scores WHERE participant_id = $1`,
      [participant_id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
