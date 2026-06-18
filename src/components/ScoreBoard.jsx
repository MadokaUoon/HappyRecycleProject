import React from 'react';
import './ScoreBoard.css';

function ScoreBoard({ counts, totalPoints }) {
  const trashTypes = [
    { id: 'cigarette', label: 'たばこ', emoji: '🚬', points: 1 },
    { id: 'can', label: '缶', emoji: '🥫', points: 10 },
    { id: 'bottle', label: 'ペットボトル', emoji: '🍾', points: 10 },
    { id: 'glass', label: 'ビン', emoji: '🫙', points: 10 },
    { id: 'other', label: 'その他', emoji: '📦', points: 1 },
  ];

  const specialItems = [
    { id: 'greeting', label: 'あいさつ', emoji: '👋', points: 3 },
    { id: 'monster', label: 'モンスター', emoji: '🎁', points: 20 },
  ];

  return (
    <div className="score-board">
      <div className="score-header">
        <h3>📊 スコア</h3>
        <div className="total-score">
          <span className="label">合計</span>
          <span className="points">{totalPoints}p</span>
        </div>
      </div>
      
      <div className="score-breakdown">
        <div className="score-section-title">ゴミ拾い</div>
        {trashTypes.map(type => {
          const count = counts[type.id];
          const points = count * type.points;
          return (
            <div key={type.id} className="score-row">
              <span className="trash-label">{type.emoji} {type.label}</span>
              <span className="details">
                {count} × {type.points}p = {points}p
              </span>
            </div>
          );
        })}

        <div className="score-section-title" style={{ marginTop: '15px' }}>スペシャル</div>
        {specialItems.map(item => {
          const count = counts[item.id];
          const points = count * item.points;
          return (
            <div key={item.id} className="score-row special-row">
              <span className="trash-label">{item.emoji} {item.label}</span>
              <span className="details">
                {count} × {item.points}p = {points}p
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScoreBoard;
