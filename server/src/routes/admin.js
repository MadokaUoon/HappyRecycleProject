const express = require('express');
const pool = require('../db');
const router = express.Router();

// 全スコア集計
router.get('/leaderboard', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id,
        p.name,
        SUM(s.points) as total_points,
        COUNT(s.id) as item_count,
        ROW_NUMBER() OVER (ORDER BY SUM(s.points) DESC) as rank
       FROM participants p
       LEFT JOIN scores s ON p.id = s.participant_id
       GROUP BY p.id, p.name
       ORDER BY total_points DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// アイテム種別別集計
router.get('/item-breakdown', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        item_type,
        COUNT(*) as count,
        SUM(points) as total_points
       FROM scores
       GROUP BY item_type
       ORDER BY total_points DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 詳細統計
router.get('/statistics', async (req, res) => {
  try {
    const stats = await pool.query(
      `SELECT 
        COUNT(DISTINCT p.id) as total_participants,
        SUM(s.points) as total_points,
        COUNT(s.id) as total_items
       FROM participants p
       LEFT JOIN scores s ON p.id = s.participant_id`
    );
    
    const itemBreakdown = await pool.query(
      `SELECT item_type, COUNT(*) as count FROM scores GROUP BY item_type`
    );
    
    res.json({
      summary: stats.rows[0],
      itemBreakdown: itemBreakdown.rows,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
