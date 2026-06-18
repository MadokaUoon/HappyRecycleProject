# Happy Recycle Project

エンタメ型ごみ拾いカウントアプリ

## 概要

ゴミ拾いイベント中にリアルタイムでカウントし、ゲーミフィケーション要素（ポイント制）を取り入れたWebアプリです。

## 機能

### 参加者用
- **リアルタイムカウント**: ごみの種類を選択してカウント
- **ポイント制**: 
  - たばこ: 1ポイント
  - 缶: 10ポイント
  - ペットボトル: 10ポイント
  - ビン: 10ポイント
  - その他: 1ポイント
- **GPS位置記録**: 拾った場所を地図にプロット
- **集計表示**: 個別の成績表示

### 運営用
- **ダッシュボード**: 全参加者のポイント一覧
- **リーダーボード**: リアルタイム順位表
- **統計分析**: ゴミの種類別集計

## 技術スタック

- **フロントエンド**: React 18
- **地図**: Leaflet + React Leaflet
- **API通信**: Axios
- **バックエンド**: (Next.jsで実装予定)
- **データベース**: (PostgreSQL/Firebase検討中)

## ディレクトリ構成

```
├── public/
├── src/
│   ├── components/
│   │   ├── UserCounter.jsx          # ユーザー用カウント画面
│   │   ├── MapDisplay.jsx           # GPS地図表示
│   │   ├── ScoreBoard.jsx           # スコア表示
│   │   └── AdminDashboard.jsx       # 運営者ダッシュボード
│   ├── pages/
│   │   ├── CounterPage.jsx          # 拾い中画面
│   │   └── AdminPage.jsx            # 運営画面
│   ├── services/
│   │   ├── api.js                   # API通信
│   │   └── geoLocation.js           # GPS機能
│   ├── App.jsx
│   └── index.jsx
├── package.json
└── README.md
```

## セットアップ

```bash
# インストール
npm install

# 開発サーバー起動
npm start

# ビルド
npm run build
```

## 次のステップ

1. バックエンドAPI実装 (Node.js/Express or Next.js)
2. データベーススキーマ設計
3. 認証機能 (参加者/運営者)
4. リアルタイム通信 (WebSocket/Firebase)
5. スマートフォン最適化
