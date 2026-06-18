import React, { useState, useEffect } from 'react';
import './UserCounter.css';
import MapDisplay from './MapDisplay';
import ScoreBoard from './ScoreBoard';

const TRASH_TYPES = [
  { id: 'cigarette', label: 'たばこ', emoji: '🚬', points: 1, category: 'trash' },
  { id: 'can', label: '缶', emoji: '🥫', points: 10, category: 'trash' },
  { id: 'bottle', label: 'ペットボトル', emoji: '🍾', points: 10, category: 'trash' },
  { id: 'glass', label: 'ビン', emoji: '🫙', points: 10, category: 'trash' },
  { id: 'other', label: 'その他', emoji: '📦', points: 1, category: 'trash' },
];

const SPECIAL_ITEMS = [
  { id: 'greeting', label: 'あいさつ', emoji: '👋', points: 3, category: 'special' },
  { id: 'monster', label: 'モンスター（宝探し）', emoji: '🎁', points: 20, category: 'special' },
];

function UserCounter() {
  const [counts, setCounts] = useState({
    cigarette: 0,
    can: 0,
    bottle: 0,
    glass: 0,
    other: 0,
    greeting: 0,
    monster: 0,
  });
  const [totalPoints, setTotalPoints] = useState(0);
  const [locations, setLocations] = useState([]);
  const [showGreetingAlert, setShowGreetingAlert] = useState(false);
  const [showMonsterAlert, setShowMonsterAlert] = useState(false);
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
    SPECIAL_ITEMS.forEach(item => {
      total += counts[item.id] * item.points;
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

  const handleGreeting = () => {
    handleCount('greeting');
    setShowGreetingAlert(true);
    setTimeout(() => setShowGreetingAlert(false), 2000);
  };

  const handleMonster = () => {
    handleCount('monster');
    setShowMonsterAlert(true);
    setTimeout(() => setShowMonsterAlert(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('本当にリセットしますか？')) {
      setCounts({
        cigarette: 0,
        can: 0,
        bottle: 0,
        glass: 0,
        other: 0,
        greeting: 0,
        monster: 0,
      });
      setLocations([]);
    }
  };

  return (
    <div className="user-counter">
      {showGreetingAlert && (
        <div className="alert alert-greeting">
          👋 あいさつゲット！ +3p
        </div>
      )}
      {showMonsterAlert && (
        <div className="alert alert-monster">
          🎁 モンスター発見！ +20p
        </div>
      )}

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
                className="counter-btn trash-btn"
                onClick={() => handleCount(type.id)}
              >
                <span className="emoji">{type.emoji}</span>
                <span className="label">{type.label}</span>
                <span className="count">{counts[type.id]}</span>
                <span className="points">×{type.points}p</span>
              </button>
            ))}
          </div>

          <div className="special-items-section">
            <h3>🌟 スペシャルアイテム</h3>
            <div className="special-buttons">
              <button
                className="counter-btn special-btn greeting-btn"
                onClick={handleGreeting}
              >
                <span className="emoji">👋</span>
                <span className="label">あいさつ</span>
                <span className="count">{counts.greeting}</span>
                <span className="points">×3p</span>
              </button>
              <button
                className="counter-btn special-btn monster-btn"
                onClick={handleMonster}
              >
                <span className="emoji">🎁</span>
                <span className="label">モンスター</span>
                <span className="label-sub">（宝探し）</span>
                <span className="count">{counts.monster}</span>
                <span className="points">×20p</span>
              </button>
            </div>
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
