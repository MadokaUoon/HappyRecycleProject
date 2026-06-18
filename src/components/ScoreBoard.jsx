import React from 'react';
import './ScoreBoard.css';

function ScoreBoard({ counts, totalPoints }) {
  const trashTypes = [
    { id: 'cigarette', label: 'たばこ', points: 1 },
    { id: 'can', label: '缶', points: 10 },
    { id: 'bottle', label: 'ペットボトル', points: 10 },
    { id: 'glass', label: 'ビン', points: 10 },
    { id: 'other', label: 'その他', points: 1 },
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
        {trashTypes.map(type => {
          const count = counts[type.id];
          const points = count * type.points;
          return (
            <div key={type.id} className="score-row">
              <span className="trash-label">{type.label}</span>
              <span className="details">
                {count} × {type.points}p = {points}p
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScoreBoard;
