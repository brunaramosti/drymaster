-- Banco D1 "drymaster-precos": preços e ofertas do site + login do painel.

CREATE TABLE IF NOT EXISTS precos (
  id             TEXT PRIMARY KEY,          -- id do produto (assets/js/dados.js)
  preco          REAL,                      -- preço em reais
  preco_de       REAL,                      -- preço antigo (riscado)
  unidade        TEXT,                      -- ex.: "chapa", "balde 30 kg"
  oferta         INTEGER NOT NULL DEFAULT 0,
  atualizado_em  TEXT NOT NULL,             -- data/hora ISO (UTC)
  atualizado_por TEXT
);

CREATE TABLE IF NOT EXISTS usuarios (
  usuario    TEXT PRIMARY KEY,
  senha_hash TEXT NOT NULL,                 -- PBKDF2-SHA256
  salt       TEXT NOT NULL,
  criado_em  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessoes (
  token_hash TEXT PRIMARY KEY,              -- SHA-256 do token (o token em si não fica salvo)
  usuario    TEXT NOT NULL,
  expira     INTEGER NOT NULL               -- epoch em ms
);

CREATE TABLE IF NOT EXISTS falhas_login (
  chave  TEXT NOT NULL,                     -- usuário ou IP
  quando INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_falhas ON falhas_login (chave, quando);

-- Ofertas que já estavam no site
INSERT OR IGNORE INTO precos (id, oferta, atualizado_em, atualizado_por) VALUES
  ('chapa-standard',   1, strftime('%Y-%m-%dT%H:%M:%SZ','now'), 'migracao'),
  ('massa-drywall',    1, strftime('%Y-%m-%dT%H:%M:%SZ','now'), 'migracao'),
  ('montante-drywall', 1, strftime('%Y-%m-%dT%H:%M:%SZ','now'), 'migracao'),
  ('la-de-vidro',      1, strftime('%Y-%m-%dT%H:%M:%SZ','now'), 'migracao');
