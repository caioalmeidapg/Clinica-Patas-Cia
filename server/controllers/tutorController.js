// server/controllers/tutorController.js
// Camada de interface HTTP: le a requisicao, chama o service, devolve JSON.
import * as tutorService from '../services/tutorService.js';
import { sendJson, readJsonBody, handle } from '../utils/http.js';

export const listTutores = handle(async (req, res) => {
  sendJson(res, 200, tutorService.list());
});

export const getTutor = handle(async (req, res, { id }) => {
  sendJson(res, 200, tutorService.getById(Number(id)));
});

export const createTutor = handle(async (req, res) => {
  const body = await readJsonBody(req);
  const tutor = tutorService.create(body);
  sendJson(res, 201, tutor);
});

export const updateTutor = handle(async (req, res, { id }) => {
  const body = await readJsonBody(req);
  const tutor = tutorService.update(Number(id), body);
  sendJson(res, 200, tutor);
});

export const deleteTutor = handle(async (req, res, { id }) => {
  tutorService.remove(Number(id));
  sendJson(res, 200, { ok: true });
});
