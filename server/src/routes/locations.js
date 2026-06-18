const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const router = express.Router();

// GPS位置記録
router.post('/', async (req, res) => {
  const { participant_id, item_type, latitude, longitude } = req.body;
  const id = uuidv4();
  
  try {
    const result = await pool.query(
      `INSERT INTO locations (id, participant_id, item_type, latitude, longitude, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [id, participant_id, item_type, latitude, longitude]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 参加者の位置情報一覧
router.get('/participant/:participant_id', async (req, res) => {
  const { participant_id } = req.params;
  
  try {
    const result = await pool.query(
      `SELECT * FROM locations WHERE participant_id = $1 ORDER BY created_at DESC`,
      [participant_id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 全位置情報取得（イベント全体）
router.get('/all', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT l.*, p.name FROM locations l
       JOIN participants p ON l.participant_id = p.id
       ORDER BY l.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
