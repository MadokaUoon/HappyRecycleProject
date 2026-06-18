# Happy Recycle Project - Backend API

📡 Express.js + PostgreSQL で構築されたバックエンド API サーバーです。

## セットアップ

### 1. 依存関係のインストール

```bash
cd server
npm install
```

### 2. PostgreSQL データベース初期化

```bash
psql -U postgres -f scripts/init-db.sql
```

### 3. 環境変数設定

```bash
cp .env.example .env
# .env を編集してデータベース設定を入力
```

### 4. サーバー起動

```bash
npm run dev
```

## API エンドポイント

### 参加者管理

- `GET /api/participants` - 参加者一覧
- `POST /api/participants` - 参加者作成
- `GET /api/participants/:id` - 参加者情報取得

### スコア管理

- `POST /api/scores` - スコア記録
- `GET /api/scores/participant/:participant_id` - 参加者のスコア一覧
- `GET /api/scores/total/:participant_id` - 参加者の合計スコア

### GPS位置情報

- `POST /api/locations` - 位置情報記録
- `GET /api/locations/participant/:participant_id` - 参加者の位置情報
- `GET /api/locations/all` - 全位置情報

### 運営管理

- `GET /api/admin/leaderboard` - リーダーボード
- `GET /api/admin/item-breakdown` - アイテム種別別集計
- `GET /api/admin/statistics` - 詳細統計

### ヘルスチェック

- `GET /api/health` - サーバーステータス

## WebSocket

リアルタイム更新用 WebSocket エンドポイント: `ws://localhost:5000`

## 環境変数

| 変数 | デフォルト | 説明 |
|------|-----------|------|
| `DB_USER` | postgres | PostgreSQL ユーザー |
| `DB_PASSWORD` | password | PostgreSQL パスワード |
| `DB_HOST` | localhost | PostgreSQL ホスト |
| `DB_PORT` | 5432 | PostgreSQL ポート |
| `DB_NAME` | happy_recycle | データベース名 |
| `PORT` | 5000 | サーバーポート |
| `NODE_ENV` | development | 実行環境 |

## ディレクトリ構造

```
server/
├── src/
│   ├── server.js           # メインサーバー
│   ├── db.js               # データベース接続
│   └── routes/
│       ├── participants.js  # 参加者 API
│       ├── scores.js        # スコア API
│       ├── locations.js     # 位置情報 API
│       ├── admin.js         # 運営管理 API
│       └── auth.js          # 認証 API
├── scripts/
│   └── init-db.sql         # DB 初期化スクリプト
├── package.json
├── .env.example
└── README.md
```

## 次のステップ

- [ ] 認証機能の実装（JWT）
- [ ] エラーハンドリング改善
- [ ] ユニットテスト追加
- [ ] デプロイメント設定
- [ ] API ドキュメント（Swagger）
