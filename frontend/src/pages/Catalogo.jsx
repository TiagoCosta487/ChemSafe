import { useMemo, useState } from 'react'
import {
  EmptyState,
  PageTitle,
  Status,
} from '../components/ui/index.jsx'
import { display } from '../utils/data.js'
import { t } from '../i18n/translations.js'

export default function Catalogo({
  products,
  onOpenProduct,
  onRefresh,
  lang = 'pt',
}) {
  const [query, setQuery] = useState('')

  // Tradução com fallback em português
  const tr = (section, key, fallback) => {
    const translated = t(lang, section, key)
    return translated === key ? fallback : translated
  }

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-PT')

    if (!term) return products

    return products.filter(product =>
      [
        product.nome_comum,
        product.nome_IUPAC,
        product.CAS,
        product.formula_quimica,
        product.pubchem_ID,
      ].some(value =>
        String(value || '')
          .toLocaleLowerCase('pt-PT')
          .includes(term),
      ),
    )
  }, [products, query])

  const labels = {
    title: tr('catalog', 'title', 'Catálogo químico'),
    description: tr(
      'catalog',
      'description',
      'Pesquisa e consulta os compostos registados na base de dados ChemSafe.',
    ),
    search: tr(
      'catalog',
      'searchPlaceholder',
      'Pesquisar por nome, CAS, fórmula ou PubChem ID...',
    ),
    searchAria: tr('catalog', 'searchProducts', 'Pesquisar produtos'),
    clear: tr('common', 'clear', 'Limpar'),
    refresh: tr('common', 'refresh', 'Atualizar'),
    active: tr('common', 'active', 'Ativo'),
    inactive: tr('common', 'inactive', 'Inativo'),
    noIupac: tr(
      'chemical',
      'iupacNotSpecified',
      'Nome IUPAC não indicado',
    ),
    consult: tr('common', 'viewSheet', 'Consultar ficha'),
    noResults: tr(
      'catalog',
      'noResults',
      'Não foram encontrados resultados',
    ),
    noProducts: tr(
      'catalog',
      'noProducts',
      'O catálogo ainda não tem produtos',
    ),
    tryAgain: tr(
      'catalog',
      'tryAnotherSearch',
      'Experimenta pesquisar por outro nome, CAS ou fórmula.',
    ),
    empty: tr(
      'catalog',
      'emptyDescription',
      'Os produtos importados e aprovados serão apresentados aqui.',
    ),
    temperature: tr(
      'catalog',
      'temperatureNote',
      'As propriedades físico-químicas apresentadas usam 20 °C como temperatura de referência, salvo indicação específica.',
    ),
    products: tr('chemical', 'products', 'produtos'),
  }

  const chemicalLabels = {
    cas: tr('chemical', 'cas', 'CAS'),
    formula: tr('chemical', 'formula', 'FÓRMULA'),
    molarMass: tr('chemical', 'molarMass', 'MASSA MOLAR'),
    physicalState: tr('chemical', 'physicalState', 'ESTADO FÍSICO'),
  }

  return (
    <section className="page-content">
      <PageTitle
        title={labels.title}
        description={labels.description}
        action={
          <Status>
            {filtered.length} {labels.products}
          </Status>
        }
      />

      <div className="toolbar">
        <div className="search-control">
          <span aria-hidden="true">⌕</span>

          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder={labels.search}
            aria-label={labels.searchAria}
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
            >
              {labels.clear}
            </button>
          )}
        </div>

        <button
          className="button button-secondary"
          type="button"
          onClick={onRefresh}
        >
          ↻ {labels.refresh}
        </button>
      </div>

      {query.trim() && filtered.length > 0 && (
        <p className="catalog-temperature-note">
          <span aria-hidden="true">ⓘ</span>
          {labels.temperature}
        </p>
      )}

      <div className="product-grid">
        {filtered.map(product => (
          <article
            className="product-card"
            key={product.produto_ID}
          >
            <div className="product-card-head">
              <span className="molecule-badge">⚗</span>

              <Status
                variant={product.ativo === 0 ? 'neutral' : 'success'}
              >
                {product.ativo === 0
                  ? labels.inactive
                  : labels.active}
              </Status>
            </div>

            <h3>{product.nome_comum}</h3>

            <p className="product-iupac">
              {display(product.nome_IUPAC, labels.noIupac)}
            </p>

            <div className="product-facts">
              <div>
                <small>{chemicalLabels.cas}</small>
                <strong>{display(product.CAS)}</strong>
              </div>

              <div>
                <small>{chemicalLabels.formula}</small>
                <strong>
                  {display(product.formula_quimica)}
                </strong>
              </div>

              <div>
                <small>{chemicalLabels.molarMass}</small>
                <strong>
                  {product.massa_molar
                    ? `${product.massa_molar} g/mol`
                    : '—'}
                </strong>
              </div>

              <div>
                <small>{chemicalLabels.physicalState}</small>
                <strong>
                  {display(product.estado_fisico)}
                </strong>
              </div>
            </div>

            <button
              className="button button-outline button-wide"
              type="button"
              onClick={() => onOpenProduct(product)}
            >
              {labels.consult} <span>→</span>
            </button>
          </article>
        ))}
      </div>

      {!filtered.length && (
        <EmptyState
          title={
            products.length
              ? labels.noResults
              : labels.noProducts
          }
          description={
            products.length
              ? labels.tryAgain
              : labels.empty
          }
        />
      )}
    </section>
  )
}