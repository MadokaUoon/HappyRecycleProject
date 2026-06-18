import React, { useState } from 'react';
import './App.css';
import UserCounter from './components/UserCounter';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [mode, setMode] = useState('counter'); // 'counter' or 'admin'

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌍 Happy Recycle Project</h1>
        <div className="mode-switcher">
          <button 
            className={mode === 'counter' ? 'active' : ''}
            onClick={() => setMode('counter')}
          >
            ごみ拾いカウント
          </button>
          <button 
            className={mode === 'admin' ? 'active' : ''}
            onClick={() => setMode('admin')}
          >
            運営ダッシュボード
          </button>
        </div>
      </header>

      <main className="app-main">
        {mode === 'counter' && <UserCounter />}
        {mode === 'admin' && <AdminDashboard />}
      </main>
    </div>
  );
}

export default App;
