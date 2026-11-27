// server/utils/http.js
// Pequenos utilitarios HTTP reaproveitados por todos os controllers,
// para nao duplicar codigo de parse de corpo / resposta JSON / erros.

export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

export function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      // protecao simples contra payload gigante
      if (raw.length > 1_000_000) {
        reject(new AppError(413, 'Corpo da requisicao muito grande.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new AppError(400, 'JSON invalido no corpo da requisicao.'));
      }
    });
    req.on('error', reject);
  });
}

// Encapsula uma rota async: captura erros (AppError ou inesperados) e
// garante que toda resposta de erro vire um JSON consistente.
export function handle(fn) {
  return async (req, res, params) => {
    try {
      await fn(req, res, params);
    } catch (err) {
      if (err instanceof AppError) {
        sendJson(res, err.statusCode, { error: err.message });
      } else {
        console.error('Erro inesperado:', err);
        sendJson(res, 500, { error: 'Erro interno do servidor.' });
      }
    }
  };
}
