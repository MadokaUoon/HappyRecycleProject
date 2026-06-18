-- PostgreSQL データベース初期化スクリプト

-- データベース作成
CREATE DATABASE happy_recycle;
\c happy_recycle;

-- テーブル: 参加者
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- テーブル: スコア
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  item_type VARCHAR(50) NOT NULL,
  points INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- テーブル: GPS位置情報
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  item_type VARCHAR(50) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- インデックス
CREATE INDEX idx_scores_participant ON scores(participant_id);
CREATE INDEX idx_scores_created ON scores(created_at);
CREATE INDEX idx_locations_participant ON locations(participant_id);
CREATE INDEX idx_locations_created ON locations(created_at);

-- サンプルデータ
INSERT INTO participants (name, email) VALUES 
  ('プレイヤー1', 'player1@example.com'),
  ('プレイヤー2', 'player2@example.com'),
  ('プレイヤー3', 'player3@example.com');
