// server/router.js
// Roteador simples: casa metodo HTTP + caminho com um controller,
// extraindo parametros de caminho (ex: /api/tutores/:id).
import * as tutorController from './controllers/tutorController.js';
import * as animalController from './controllers/animalController.js';

const routes = [
  { method: 'GET', pattern: /^\/api\/tutores$/, handler: tutorController.listTutores, params: [] },
  { method: 'POST', pattern: /^\/api\/tutores$/, handler: tutorController.createTutor, params: [] },
  { method: 'GET', pattern: /^\/api\/tutores\/(\d+)$/, handler: tutorController.getTutor, params: ['id'] },
  { method: 'PUT', pattern: /^\/api\/tutores\/(\d+)$/, handler: tutorController.updateTutor, params: ['id'] },
  { method: 'DELETE', pattern: /^\/api\/tutores\/(\d+)$/, handler: tutorController.deleteTutor, params: ['id'] },

  { method: 'GET', pattern: /^\/api\/tutores\/(\d+)\/animais$/, handler: animalController.listAnimaisDoTutor, params: ['tutorId'] },
  { method: 'POST', pattern: /^\/api\/tutores\/(\d+)\/animais$/, handler: animalController.createAnimal, params: ['tutorId'] },

  { method: 'GET', pattern: /^\/api\/animais\/(\d+)$/, handler: animalController.getAnimal, params: ['id'] },
  { method: 'PUT', pattern: /^\/api\/animais\/(\d+)$/, handler: animalController.updateAnimal, params: ['id'] },
  { method: 'DELETE', pattern: /^\/api\/animais\/(\d+)$/, handler: animalController.deleteAnimal, params: ['id'] },
];

// Retorna o handler casado (ja parametrizado) ou null se nenhuma rota bater.
export function matchRoute(method, pathname) {
  for (const route of routes) {
    if (route.method !== method) continue;
    const match = route.pattern.exec(pathname);
    if (!match) continue;
    const params = {};
    route.params.forEach((name, i) => {
      params[name] = match[i + 1];
    });
    return { handler: route.handler, params };
  }
  return null;
}
