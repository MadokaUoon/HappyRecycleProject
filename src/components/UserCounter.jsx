import React, { useState, useEffect } from 'react';
import './UserCounter.css';
import MapDisplay from './MapDisplay';
import ScoreBoard from './ScoreBoard';

const TRASH_TYPES = [
  { id: 'cigarette', label: 'たばこ', emoji: '🚬', points: 1 },
  { id: 'can', label: '缶', emoji: '🥫', points: 10 },
  { id: 'bottle', label: 'ペットボトル', emoji: '🍾', points: 10 },
  { id: 'glass', label: 'ビン', emoji: '🫙', points: 10 },
  { id: 'other', label: 'その他', emoji: '📦', points: 1 },
];

function UserCounter() {
  const [counts, setCounts] = useState({
    cigarette: 0,
    can: 0,
    bottle: 0,
    glass: 0,
    other: 0,
  });
  const [totalPoints, setTotalPoints] = useState(0);
  const [locations, setLocations] = useState([]);
  const [userId, setUserId] = useState(() => {
    let id = localStorage.getItem('userId');
    if (!id) {
      id = 'user_' + Date.now();
      localStorage.setItem('userId', id);
    }
    return id;
  });

  // ポイント計算
  useEffect(() => {
    let total = 0;
    TRASH_TYPES.forEach(type => {
      total += counts[type.id] * type.points;
    });
    setTotalPoints(total);
  }, [counts]);

  const handleCount = async (trashType) => {
    // カウント増加
    setCounts(prev => ({
      ...prev,
      [trashType]: prev[trashType] + 1
    }));

    // GPS位置取得
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocations(prev => [...prev, {
            id: Date.now(),
            type: trashType,
            lat: latitude,
            lng: longitude,
            timestamp: new Date().toISOString(),
          }]);
        },
        (error) => {
          console.warn('GPS取得失敗:', error);
        }
      );
    }
  };

  const handleReset = () => {
    if (window.confirm('本当にリセットしますか？')) {
      setCounts({
        cigarette: 0,
        can: 0,
        bottle: 0,
        glass: 0,
        other: 0,
      });
      setLocations([]);
    }
  };

  return (
    <div className="user-counter">
      <div className="counter-layout">
        <div className="counter-section">
          <div className="counter-header">
            <h2>🗑️ ごみ拾いカウント</h2>
            <p className="user-id">ID: {userId}</p>
          </div>

          <div className="counter-buttons">
            {TRASH_TYPES.map(type => (
              <button
                key={type.id}
                className="counter-btn"
                onClick={() => handleCount(type.id)}
              >
                <span className="emoji">{type.emoji}</span>
                <span className="label">{type.label}</span>
                <span className="count">{counts[type.id]}</span>
                <span className="points">×{type.points}p</span>
              </button>
            ))}
          </div>

          <ScoreBoard counts={counts} totalPoints={totalPoints} />

          <button className="reset-btn" onClick={handleReset}>
            🔄 リセット
          </button>
        </div>

        <div className="map-section">
          <MapDisplay locations={locations} />
        </div>
      </div>
    </div>
  );
}

export default UserCounter;
