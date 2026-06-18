import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';

function AdminDashboard() {
  const [participants, setParticipants] = useState([
    {
      id: 'user_1',
      name: 'Player 1',
      points: 165,
      itemCount: { cigarette: 5, can: 8, bottle: 4, glass: 2, other: 10, greeting: 2, monster: 1 },
    },
    {
      id: 'user_2',
      name: 'Player 2',
      points: 158,
      itemCount: { cigarette: 2, can: 10, bottle: 3, glass: 1, other: 5, greeting: 1, monster: 2 },
    },
    {
      id: 'user_3',
      name: 'Player 3',
      points: 112,
      itemCount: { cigarette: 8, can: 5, bottle: 2, glass: 0, other: 15, greeting: 3, monster: 0 },
    },
  ]);

  const [totalStats, setTotalStats] = useState({
    totalParticipants: 0,
    totalPoints: 0,
    totalItems: {},
  });

  useEffect(() => {
    // 統計計算
    const stats = {
      totalParticipants: participants.length,
      totalPoints: participants.reduce((sum, p) => sum + p.points, 0),
      totalItems: {
        cigarette: 0,
        can: 0,
        bottle: 0,
        glass: 0,
        other: 0,
        greeting: 0,
        monster: 0,
      },
    };

    participants.forEach(p => {
      Object.keys(p.itemCount).forEach(key => {
        stats.totalItems[key] += p.itemCount[key];
      });
    });

    setTotalStats(stats);
  }, [participants]);

  // ソート済み参加者（ポイント降順）
  const sortedParticipants = [...participants].sort((a, b) => b.points - a.points);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-grid">
        <div className="stats-section">
          <h2>📈 統計情報</h2>
          
          <div className="stat-cards">
            <div className="stat-card">
              <span className="stat-label">参加者数</span>
              <span className="stat-value">{totalStats.totalParticipants}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">合計ポイント</span>
              <span className="stat-value">{totalStats.totalPoints}p</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">拾ったゴミ総数</span>
              <span className="stat-value">
                {Object.keys(totalStats.totalItems).reduce((sum, key) => {
                  if (['cigarette', 'can', 'bottle', 'glass', 'other'].includes(key)) {
                    return sum + totalStats.totalItems[key];
                  }
                  return sum;
                }, 0)}
              </span>
            </div>
          </div>

          <div className="item-breakdown">
            <h3>🗑️ ゴミ種別集計</h3>
            <div className="breakdown-list">
              <div className="breakdown-item">
                <span>🚬 たばこ</span>
                <span className="count">{totalStats.totalItems.cigarette}</span>
              </div>
              <div className="breakdown-item">
                <span>🥫 缶</span>
                <span className="count">{totalStats.totalItems.can}</span>
              </div>
              <div className="breakdown-item">
                <span>🍾 ペットボトル</span>
                <span className="count">{totalStats.totalItems.bottle}</span>
              </div>
              <div className="breakdown-item">
                <span>🫙 ビン</span>
                <span className="count">{totalStats.totalItems.glass}</span>
              </div>
              <div className="breakdown-item">
                <span>📦 その他</span>
                <span className="count">{totalStats.totalItems.other}</span>
              </div>
            </div>
          </div>

          <div className="item-breakdown">
            <h3>⭐ スペシャルアイテム集計</h3>
            <div className="breakdown-list">
              <div className="breakdown-item">
                <span>👋 あいさつ</span>
                <span className="count">{totalStats.totalItems.greeting}</span>
              </div>
              <div className="breakdown-item special-item">
                <span>🎁 モンスター（宝探し）</span>
                <span className="count">{totalStats.totalItems.monster}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="leaderboard-section">
          <h2>🏆 リーダーボード</h2>
          <div className="leaderboard">
            {sortedParticipants.map((participant, index) => (
              <div key={participant.id} className="leaderboard-item">
                <div className="rank">
                  {index === 0 && '🥇'}
                  {index === 1 && '🥈'}
                  {index === 2 && '🥉'}
                  {index >= 3 && `#${index + 1}`}
                </div>
                <div className="participant-info">
                  <span className="name">{participant.name}</span>
                  <span className="id">({participant.id})</span>
                </div>
                <div className="points-badge">{participant.points}p</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="detailed-table">
        <h2>詳細情報</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>順位</th>
                <th>ユーザーID</th>
                <th>ポイント</th>
                <th>🚬</th>
                <th>🥫</th>
                <th>🍾</th>
                <th>🫙</th>
                <th>📦</th>
                <th>👋</th>
                <th>🎁</th>
              </tr>
            </thead>
            <tbody>
              {sortedParticipants.map((participant, index) => (
                <tr key={participant.id}>
                  <td className="rank-cell">{index + 1}</td>
                  <td>{participant.id}</td>
                  <td className="points-cell">{participant.points}p</td>
                  <td>{participant.itemCount.cigarette}</td>
                  <td>{participant.itemCount.can}</td>
                  <td>{participant.itemCount.bottle}</td>
                  <td>{participant.itemCount.glass}</td>
                  <td>{participant.itemCount.other}</td>
                  <td>{participant.itemCount.greeting}</td>
                  <td className="special-col">{participant.itemCount.monster}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
