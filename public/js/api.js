// public/js/api.js
// Pequena camada de acesso a API, reaproveitada por todas as telas,
// para nao duplicar a logica de fetch + tratamento de erro em cada pagina.

async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const mensagem = (data && data.error) || `Erro inesperado (HTTP ${res.status}).`;
    throw new Error(mensagem);
  }
  return data;
}

export const api = {
  // Tutores
  listarTutores: () => request('/api/tutores'),
  buscarTutor: (id) => request(`/api/tutores/${id}`),
  criarTutor: (dados) => request('/api/tutores', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarTutor: (id, dados) => request(`/api/tutores/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
  excluirTutor: (id) => request(`/api/tutores/${id}`, { method: 'DELETE' }),

  // Animais
  listarAnimaisDoTutor: (tutorId) => request(`/api/tutores/${tutorId}/animais`),
  buscarAnimal: (id) => request(`/api/animais/${id}`),
  criarAnimal: (tutorId, dados) => request(`/api/tutores/${tutorId}/animais`, { method: 'POST', body: JSON.stringify(dados) }),
  atualizarAnimal: (id, dados) => request(`/api/animais/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
  excluirAnimal: (id) => request(`/api/animais/${id}`, { method: 'DELETE' }),
};

export function mostrarErro(elemento, erro) {
  elemento.textContent = erro.message || String(erro);
  elemento.classList.add('visivel');
}

export function ocultarErro(elemento) {
  elemento.textContent = '';
  elemento.classList.remove('visivel');
}

// Mascara simples de telefone: formata progressivamente como (99) 99999-9999
export function mascararTelefone(valor) {
  const digitos = valor.replace(/\D/g, '').slice(0, 11);
  let formatado = digitos;
  if (digitos.length > 0) formatado = `(${digitos.slice(0, 2)}`;
  if (digitos.length >= 3) formatado += `) ${digitos.slice(2, 7)}`;
  if (digitos.length >= 8) formatado += `-${digitos.slice(7, 11)}`;
  return formatado;
}
