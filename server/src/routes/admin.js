const express = require('express');
const pool = require('../db');
const router = express.Router();

// 全チームのリーダーボード（子供の人数で割ったポイント）
router.get('/leaderboard', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        t.id,
        t.team_name,
        t.school_name,
        t.children_count,
        t.adults_count,
        COUNT(s.id) as item_count,
        COALESCE(SUM(s.points), 0) as total_points,
        CASE 
          WHEN t.children_count > 0 THEN COALESCE(SUM(s.points), 0)::float / t.children_count
          ELSE 0
        END as points_per_child,
        ROW_NUMBER() OVER (ORDER BY 
          CASE 
            WHEN t.children_count > 0 THEN COALESCE(SUM(s.points), 0)::float / t.children_count
            ELSE 0
          END DESC
        ) as rank
       FROM teams t
       LEFT JOIN scores s ON t.id = s.team_id
       GROUP BY t.id, t.team_name, t.school_name, t.children_count, t.adults_count
       ORDER BY points_per_child DESC`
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
        COUNT(DISTINCT t.id) as total_teams,
        SUM(t.children_count) as total_children,
        SUM(t.adults_count) as total_adults,
        COUNT(DISTINCT p.id) as total_participants,
        COALESCE(SUM(s.points), 0) as total_points,
        COUNT(DISTINCT s.id) as total_items
       FROM teams t
       LEFT JOIN participants p ON t.id = p.team_id
       LEFT JOIN scores s ON t.id = s.team_id`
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
