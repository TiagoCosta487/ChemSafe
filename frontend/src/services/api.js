
const API_BASE = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '')

export function getApiBase() {
  return API_BASE
}

export async function apiRequest(
  path,
  { token = '', ...options } = {},
) {
  let response

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
        ...(options.body &&
        typeof options.body === 'string' &&
        !options.headers?.['Content-Type']
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...(options.headers || {}),
      },
    })
  } catch {
    throw new Error(
      `Não foi possível contactar o servidor ChemSafe (${API_BASE}). Confirma se o backend está ligado.`,
    )
  }

  const contentType =
    response.headers.get('content-type') || ''

  const data = contentType.includes('application/json')
    ? await response.json().catch(() => ({}))
    : await response.text().catch(() => '')

  if (!response.ok) {
    throw new Error(
      data?.mensagem ||
      data?.message ||
      (typeof data === 'string' ? data : '') ||
      `Erro HTTP ${response.status}`,
    )
  }

  return data
}
