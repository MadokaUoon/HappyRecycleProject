import React, { useEffect } from 'react';
import './MapDisplay.css';

function MapDisplay({ locations }) {
  const TRASH_EMOJIS = {
    cigarette: '🚬',
    can: '🥫',
    bottle: '🍾',
    glass: '🫙',
    other: '📦',
  };

  useEffect(() => {
    // Leaflet読み込み
    if (!window.L) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, []);

  const initMap = () => {
    const mapContainer = document.getElementById('map');
    if (!mapContainer || !window.L) return;

    // 既存のマップをクリア
    if (window.currentMap) {
      window.currentMap.remove();
    }

    // デフォルト位置（日本の中心）
    const defaultLat = 36.2048;
    const defaultLng = 138.2529;

    window.currentMap = window.L.map('map').setView([defaultLat, defaultLng], 13);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    }).addTo(window.currentMap);

    // マーカーを追加
    locations.forEach(loc => {
      const marker = window.L.marker([loc.lat, loc.lng]).addTo(window.currentMap);
      marker.bindPopup(`
        <div class="popup">
          <span>${TRASH_EMOJIS[loc.type] || '📦'}</span>
          <span>${new Date(loc.timestamp).toLocaleTimeString()}</span>
        </div>
      `);
    });

    // ユーザー位置の中心に合わせる
    if (locations.length > 0) {
      const lats = locations.map(l => l.lat);
      const lngs = locations.map(l => l.lng);
      const avgLat = lats.reduce((a, b) => a + b) / lats.length;
      const avgLng = lngs.reduce((a, b) => a + b) / lngs.length;
      window.currentMap.setView([avgLat, avgLng], 14);
    }
  };

  return (
    <div className="map-display">
      <h3>📍 拾った場所</h3>
      <div id="map" className="map-container"></div>
      <div className="location-count">
        記録: {locations.length}件
      </div>
    </div>
  );
}

export default MapDisplay;
