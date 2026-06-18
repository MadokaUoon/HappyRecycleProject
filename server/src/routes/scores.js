const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db');
const router = express.Router();

// スコア記録
router.post('/', async (req, res) => {
  const { participant_id, team_id, item_type, points } = req.body;
  const id = uuidv4();
  
  if (!participant_id || !team_id || !item_type || points === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  try {
    const result = await pool.query(
      `INSERT INTO scores (id, participant_id, team_id, item_type, points, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [id, participant_id, team_id, item_type, points]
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

// チームのスコア集計
router.get('/team/:team_id', async (req, res) => {
  const { team_id } = req.params;
  
  try {
    // チーム情報と子供の人数を取得
    const teamResult = await pool.query(
      `SELECT children_count FROM teams WHERE id = $1`,
      [team_id]
    );
    
    if (teamResult.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    const childrenCount = teamResult.rows[0].children_count;
    
    // スコア合計を取得
    const scoresResult = await pool.query(
      `SELECT SUM(points) as total_points, COUNT(*) as item_count
       FROM scores WHERE team_id = $1`,
      [team_id]
    );
    
    const totalPoints = scoresResult.rows[0].total_points || 0;
    const itemCount = scoresResult.rows[0].item_count || 0;
    
    // 子供の人数で割ったポイント
    const pointsPerChild = childrenCount > 0 ? totalPoints / childrenCount : 0;
    
    res.json({
      team_id,
      total_points: totalPoints,
      item_count: itemCount,
      children_count: childrenCount,
      points_per_child: parseFloat(pointsPerChild.toFixed(2)),
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
