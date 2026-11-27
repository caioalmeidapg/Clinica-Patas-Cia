// server/db.js
// Camada de dados (base): abre a conexão SQLite e garante o schema.
// Usamos o módulo nativo node:sqlite (Node >= 22) para não depender de
// nenhum pacote externo via npm install.
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'clinica.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS tutores (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    nome     TEXT NOT NULL,
    telefone TEXT NOT NULL,
    email    TEXT
  );

  CREATE TABLE IF NOT EXISTS animais (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    tutor_id     INTEGER NOT NULL,
    nome         TEXT NOT NULL,
    especie      TEXT NOT NULL,
    raca         TEXT,
    idade        INTEGER,
    observacoes  TEXT,
    FOREIGN KEY (tutor_id) REFERENCES tutores(id) ON DELETE RESTRICT
  );
`);

export default db;
