
export function getArray(data, ...keys) {
  if (Array.isArray(data)) return data

  for (const key of keys) {
    if (Array.isArray(data?.[key])) {
      return data[key]
    }
  }

  return []
}

export function display(value, fallback = '—') {
  return value === null ||
    value === undefined ||
    value === ''
    ? fallback
    : value
}

export function formatDate(value) {
  if (!value) return '—'

  const date = new Date(value)

  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString('pt-PT')
}

export const EMPTY_AUTH = {
  email: '',
  password: '',
  nome_utilizador: '',
  idioma: 'pt',
}

