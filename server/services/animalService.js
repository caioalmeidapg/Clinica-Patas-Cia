// server/services/animalService.js
// Camada de servico: regras de negocio da entidade Animal.
import * as animalRepository from '../repositories/animalRepository.js';
import * as tutorService from './tutorService.js';
import { AppError } from '../utils/http.js';
import {
  requireNonEmptyString,
  validateOptionalNonNegativeInteger,
} from '../utils/validation.js';

function validate(data) {
  const errors = [
    requireNonEmptyString(data.nome, 'nome'),
    requireNonEmptyString(data.especie, 'especie'),
    validateOptionalNonNegativeInteger(data.idade, 'idade'),
  ].filter(Boolean);

  if (errors.length > 0) {
    throw new AppError(400, errors.join(' '));
  }
}

export function listByTutor(tutorId) {
  tutorService.getById(tutorId); // 404 se o tutor nao existir
  return animalRepository.findByTutorId(tutorId);
}

export function getById(id) {
  const animal = animalRepository.findById(id);
  if (!animal) {
    throw new AppError(404, `Animal com id ${id} nao encontrado.`);
  }
  return animal;
}

export function create(tutorId, data) {
  tutorService.getById(tutorId); // garante que o tutor existe
  validate(data);
  return animalRepository.create({ ...data, tutorId });
}

export function update(id, data) {
  getById(id);
  validate(data);
  return animalRepository.update(id, data);
}

export function remove(id) {
  getById(id);
  animalRepository.remove(id);
}
