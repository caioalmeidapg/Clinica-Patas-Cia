// server/services/tutorService.js
// Camada de servico: aplica as regras do cenario antes de falar com o
// repositorio. Nenhum SQL aqui - so regras de negocio e validacao.
import * as tutorRepository from '../repositories/tutorRepository.js';
import * as animalRepository from '../repositories/animalRepository.js';
import { AppError } from '../utils/http.js';
import {
  requireNonEmptyString,
  validateTelefone,
  validateOptionalEmail,
} from '../utils/validation.js';

function validate(data) {
  const errors = [
    requireNonEmptyString(data.nome, 'nome'),
    validateTelefone(data.telefone),
    validateOptionalEmail(data.email),
  ].filter(Boolean);

  if (errors.length > 0) {
    throw new AppError(400, errors.join(' '));
  }
}

export function list() {
  return tutorRepository.findAll();
}

export function getById(id) {
  const tutor = tutorRepository.findById(id);
  if (!tutor) {
    throw new AppError(404, `Tutor com id ${id} nao encontrado.`);
  }
  return tutor;
}

export function create(data) {
  validate(data);
  return tutorRepository.create(data);
}

export function update(id, data) {
  getById(id); // garante que existe, senao lanca 404
  validate(data);
  return tutorRepository.update(id, data);
}

export function remove(id) {
  getById(id); // garante que existe, senao lanca 404
  const quantidadeAnimais = animalRepository.countByTutorId(id);
  if (quantidadeAnimais > 0) {
    throw new AppError(
      409,
      'Nao e possivel excluir um tutor que ainda possui animais cadastrados.'
    );
  }
  tutorRepository.remove(id);
}
