// server/repositories/tutorRepository.js
// Camada de dados: unico lugar que fala SQL sobre a tabela "tutores".
import db from '../db.js';

const stmts = {
  insert: db.prepare(
    'INSERT INTO tutores (nome, telefone, email) VALUES (?, ?, ?)'
  ),
  findAll: db.prepare('SELECT * FROM tutores ORDER BY nome'),
  findById: db.prepare('SELECT * FROM tutores WHERE id = ?'),
  update: db.prepare(
    'UPDATE tutores SET nome = ?, telefone = ?, email = ? WHERE id = ?'
  ),
  remove: db.prepare('DELETE FROM tutores WHERE id = ?'),
};

export function create({ nome, telefone, email }) {
  const info = stmts.insert.run(nome.trim(), telefone.trim(), email ? email.trim() : null);
  return findById(Number(info.lastInsertRowid));
}

export function findAll() {
  return stmts.findAll.all();
}

export function findById(id) {
  return stmts.findById.get(id) ?? null;
}

export function update(id, { nome, telefone, email }) {
  stmts.update.run(nome.trim(), telefone.trim(), email ? email.trim() : null, id);
  return findById(id);
}

export function remove(id) {
  stmts.remove.run(id);
}
