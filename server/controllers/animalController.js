// server/controllers/animalController.js
import * as animalService from '../services/animalService.js';
import { sendJson, readJsonBody, handle } from '../utils/http.js';

export const listAnimaisDoTutor = handle(async (req, res, { tutorId }) => {
  sendJson(res, 200, animalService.listByTutor(Number(tutorId)));
});

export const getAnimal = handle(async (req, res, { id }) => {
  sendJson(res, 200, animalService.getById(Number(id)));
});

export const createAnimal = handle(async (req, res, { tutorId }) => {
  const body = await readJsonBody(req);
  const animal = animalService.create(Number(tutorId), body);
  sendJson(res, 201, animal);
});

export const updateAnimal = handle(async (req, res, { id }) => {
  const body = await readJsonBody(req);
  const animal = animalService.update(Number(id), body);
  sendJson(res, 200, animal);
});

export const deleteAnimal = handle(async (req, res, { id }) => {
  animalService.remove(Number(id));
  sendJson(res, 200, { ok: true });
});
