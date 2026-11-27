// server/utils/validation.js
// Regras de validacao reaproveitaveis entre as entidades, evitando
// duplicar a mesma logica em tutorService e animalService.

const TELEFONE_REGEX = /^\(\d{2}\)\s?\d{4,5}-\d{4}$/;

export function requireNonEmptyString(value, fieldName) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return `O campo "${fieldName}" e obrigatorio.`;
  }
  return null;
}

export function validateTelefone(value) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return 'O campo "telefone" e obrigatorio.';
  }
  if (!TELEFONE_REGEX.test(value.trim())) {
    return 'Telefone em formato invalido. Use o formato (99) 99999-9999.';
  }
  return null;
}

export function validateOptionalNonNegativeInteger(value, fieldName) {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0) {
    return `O campo "${fieldName}" deve ser um numero inteiro nao negativo.`;
  }
  return null;
}

export function validateOptionalEmail(value) {
  if (value === undefined || value === null || value === '') return null;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!EMAIL_REGEX.test(value.trim())) {
    return 'E-mail em formato invalido.';
  }
  return null;
}
