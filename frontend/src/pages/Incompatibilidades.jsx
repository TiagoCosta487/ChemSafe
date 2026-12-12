import { useMemo, useState } from 'react'
import {
  EmptyState,
  PageTitle,
  Status,
} from '../components/ui/index.jsx'
import { display } from '../utils/data.js'

const translations = {
  pt: {
    title: 'Incompatibilidades químicas',
    description: 'Consulta as relações de incompatibilidade documentadas entre produtos químicos.',
    records: 'registos',
    warning: 'Os registos são informativos e não substituem a avaliação de segurança.',
    refresh: 'Atualizar',
    search: 'Pesquisar produto, motivo ou fonte...',
    clear: 'Limpar',
    productA: 'PRODUTO A',
    productB: 'PRODUTO B',
    incompatible: 'Incompatibilidade',
    noReason: 'Não foi indicada uma descrição adicional.',
    source: 'Fonte',
    noResults: 'Nenhuma incompatibilidade encontrada',
    noResultsDescription: 'Não existem registos que correspondam à tua pesquisa.',
    empty: 'Sem incompatibilidades registadas',
    emptyDescription: 'Quando existirem relações documentadas na base de dados, serão apresentadas aqui.',
  },
  en: {
    title: 'Chemical incompatibilities',
    description: 'Consult documented incompatibility relationships between chemical products.',
    records: 'records',
    warning: 'These records are informative and do not replace a safety assessment.',
    refresh: 'Refresh',
    search: 'Search product, reason or source...',
    clear: 'Clear',
    productA: 'PRODUCT A',
    productB: 'PRODUCT B',
    incompatible: 'Incompatibility',
    noReason: 'No additional description was provided.',
    source: 'Source',
    noResults: 'No incompatibilities found',
    noResultsDescription: 'No records match your search.',
    empty: 'No incompatibilities registered',
    emptyDescription: 'Documented relationships will be displayed here when available in the database.',
  },
  es: {
    title: 'Incompatibilidades químicas',
    description: 'Consulta las relaciones de incompatibilidad documentadas entre productos químicos.',
    records: 'registros',
    warning: 'Estos registros son informativos y no sustituyen una evaluación de seguridad.',
    refresh: 'Actualizar',
    search: 'Buscar producto, motivo o fuente...',
    clear: 'Limpiar',
    productA: 'PRODUCTO A',
    productB: 'PRODUCTO B',
    incompatible: 'Incompatibilidad',
    noReason: 'No se ha indicado una descripción adicional.',
    source: 'Fuente',
    noResults: 'No se encontraron incompatibilidades',
    noResultsDescription: 'No hay registros que coincidan con tu búsqueda.',
    empty: 'No hay incompatibilidades registradas',
    emptyDescription: 'Las relaciones documentadas se mostrarán aquí cuando estén disponibles en la base de datos.',
  },
}

export default function Incompatibilidades({
  items = [],
  onRefresh,
  lang = 'pt',
}) {
  const [search, setSearch] = useState('')

  const text = translations[lang] || translations.pt

  const filteredItems = useMemo(() => {
    const term = search.trim().toLocaleLowerCase()

    if (!term) return items

    return items.filter(item => {
      const searchableText = [
        item.produto_A,
        item.produto_B,
        item.motivo,
        item.fonte,
        item.classificacao,
      ]
        .map(value => display(value, ''))
        .join(' ')
        .toLocaleLowerCase()

      return searchableText.includes(term)
    })
  }, [items, search])

  return (
    <section className="page-content">
      <PageTitle
        title={text.title}
        description={text.description}
        action={
          <Status>
            {filteredItems.length} {text.records}
          </Status>
        }
      />

      <div className="toolbar">
        <span className="muted-copy">
          {text.warning}
        </span>

        <button
          type="button"
          className="button button-secondary"
          onClick={onRefresh}
        >
          ↻ {text.refresh}
        </button>
      </div>

      <div className="search-bar">
        <span aria-hidden="true">⌕</span>

        <input
          type="search"
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder={text.search}
          aria-label={text.search}
        />

        {search && (
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setSearch('')}
          >
            {text.clear}
          </button>
        )}
      </div>

      {filteredItems.length > 0 ? (
        <div className="incompatibility-list">
          {filteredItems.map((item, index) => (
            <article
              className="panel incompatibility-card"
              key={item.incompatibilidade_ID || index}
            >
              <div className="incompatibility-pair">
                <div>
                  <small>{text.productA}</small>
                  <strong>{display(item.produto_A)}</strong>
                </div>

                <span className="incompatibility-symbol">
                  ↔
                </span>

                <div>
                  <small>{text.productB}</small>
                  <strong>{display(item.produto_B)}</strong>
                </div>

                <Status variant="warning">
                  {text.incompatible}
                </Status>
              </div>

              <p>
                {display(item.motivo, text.noReason)}
              </p>

              {item.fonte && (
                <small className="muted-copy">
                  {text.source}: {item.fonte}
                </small>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title={
            items.length
              ? text.noResults
              : text.empty
          }
          description={
            items.length
              ? text.noResultsDescription
              : text.emptyDescription
          }
        />
      )}
    </section>
  )
}