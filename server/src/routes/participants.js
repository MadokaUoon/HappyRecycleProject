const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const router = express.Router();

// 参加者一覧取得
router.get('/', async (req, res) => {
  const { team_id } = req.query;
  
  try {
    let query = 'SELECT * FROM participants';
    const params = [];
    
    if (team_id) {
      query += ' WHERE team_id = $1';
      params.push(team_id);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 参加者作成
router.post('/', async (req, res) => {
  const { team_id, name, email } = req.body;
  const id = uuidv4();
  
  if (!team_id || !name) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  try {
    const result = await pool.query(
      `INSERT INTO participants (id, team_id, name, email)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [id, team_id, name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 参加者情報取得
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query(
      'SELECT * FROM participants WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Participant not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
