const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { WebSocketServer } = require('ws');
const http = require('http');

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// ミドルウェア
app.use(cors());
app.use(express.json());

// ルート
app.use('/api/teams', require('./routes/teams'));
app.use('/api/participants', require('./routes/participants'));
app.use('/api/scores', require('./routes/scores'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/auth', require('./routes/auth'));

// WebSocket 接続
wss.on('connection', (ws) => {
  console.log('新しいクライアント接続');
  
  ws.on('message', (message) => {
    console.log('受信:', message);
    // ブロードキャスト
    wss.clients.forEach(client => {
      if (client.readyState === 1) {
        client.send(message);
      }
    });
  });
  
  ws.on('close', () => {
    console.log('クライアント接続切断');
  });
});

// ヘルスチェック
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🚀 Happy Recycle Backend サーバーが起動しました`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🔌 WebSocket: ws://localhost:${PORT}`);
});

module.exports = app;
