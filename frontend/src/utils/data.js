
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

export const ECHA_IMPORTS = [
  {
    path: '/echa/importar',
    title: 'Classificações harmonizadas CLP',
    description:
      'Importa classificações, categorias de perigo e informação harmonizada da lista CLP.',
    tag: 'CLP',
  },
  {
    path: '/echa/svhc/importar',
    title: 'Candidate List — SVHC',
    description:
      'Importa substâncias que suscitam elevada preocupação.',
    tag: 'SVHC',
  },
  {
    path: '/echa/anexo-xiv/importar',
    title: 'REACH — Anexo XIV',
    description:
      'Importa substâncias sujeitas a autorização.',
    tag: 'ANEXO XIV',
  },
  {
    path: '/echa/anexo-xvii/importar',
    title: 'REACH — Anexo XVII',
    description:
      'Importa substâncias sujeitas a restrições.',
    tag: 'ANEXO XVII',
  },
]
