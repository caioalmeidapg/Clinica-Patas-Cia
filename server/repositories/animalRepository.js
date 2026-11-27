// server/repositories/animalRepository.js
// Camada de dados: unico lugar que fala SQL sobre a tabela "animais".
import db from '../db.js';

const stmts = {
  insert: db.prepare(
    `INSERT INTO animais (tutor_id, nome, especie, raca, idade, observacoes)
     VALUES (?, ?, ?, ?, ?, ?)`
  ),
  findByTutorId: db.prepare(
    'SELECT * FROM animais WHERE tutor_id = ? ORDER BY nome'
  ),
  findById: db.prepare('SELECT * FROM animais WHERE id = ?'),
  update: db.prepare(
    `UPDATE animais SET nome = ?, especie = ?, raca = ?, idade = ?, observacoes = ?
     WHERE id = ?`
  ),
  remove: db.prepare('DELETE FROM animais WHERE id = ?'),
  countByTutorId: db.prepare(
    'SELECT COUNT(*) AS total FROM animais WHERE tutor_id = ?'
  ),
};

export function create({ tutorId, nome, especie, raca, idade, observacoes }) {
  const info = stmts.insert.run(
    tutorId,
    nome.trim(),
    especie.trim(),
    raca ? raca.trim() : null,
    idade === undefined || idade === null || idade === '' ? null : Number(idade),
    observacoes ? observacoes.trim() : null
  );
  return findById(Number(info.lastInsertRowid));
}

export function findByTutorId(tutorId) {
  return stmts.findByTutorId.all(tutorId);
}

export function findById(id) {
  return stmts.findById.get(id) ?? null;
}

export function update(id, { nome, especie, raca, idade, observacoes }) {
  stmts.update.run(
    nome.trim(),
    especie.trim(),
    raca ? raca.trim() : null,
    idade === undefined || idade === null || idade === '' ? null : Number(idade),
    observacoes ? observacoes.trim() : null,
    id
  );
  return findById(id);
}

export function remove(id) {
  stmts.remove.run(id);
}

export function countByTutorId(tutorId) {
  return stmts.countByTutorId.get(tutorId).total;
}
