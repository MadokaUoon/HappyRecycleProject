-- PostgreSQL データベース初期化スクリプト

-- データベース作成
CREATE DATABASE happy_recycle;
\c happy_recycle;

-- テーブル: チーム
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name VARCHAR(255) NOT NULL,
  school_name VARCHAR(255),
  children_count INT NOT NULL DEFAULT 0,
  adults_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- テーブル: 参加者
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- テーブル: スコア
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  item_type VARCHAR(50) NOT NULL,
  points INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- テーブル: GPS位置情報
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  item_type VARCHAR(50) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- インデックス
CREATE INDEX idx_participants_team ON participants(team_id);
CREATE INDEX idx_scores_participant ON scores(participant_id);
CREATE INDEX idx_scores_team ON scores(team_id);
CREATE INDEX idx_scores_created ON scores(created_at);
CREATE INDEX idx_locations_participant ON locations(participant_id);
CREATE INDEX idx_locations_team ON locations(team_id);
CREATE INDEX idx_locations_created ON locations(created_at);

-- サンプルデータ
INSERT INTO teams (team_name, school_name, children_count, adults_count) VALUES 
  ('チーム1', '東小学校', 5, 2),
  ('チーム2', '西小学校', 4, 2),
  ('チーム3', '北小学校', 6, 3);
