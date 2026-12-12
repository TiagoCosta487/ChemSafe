import { useState } from 'react'
import {
  EmptyState,
  PageTitle,
  Status,
} from '../components/ui/index.jsx'

import {
  display,
  formatDate,
} from '../utils/data.js'

export default function ProdutoDetalhe({
  product,
  hazards = [],
  sheets = [],
  incompatibilities = [],
  nist,
  onBack,
  lang = 'pt',
}) {
  const [hazardsExpanded, setHazardsExpanded] = useState(true)
  const [incompatibilitiesExpanded, setIncompatibilitiesExpanded] =
    useState(true)

  const translations = {
    pt: {
      back: 'Voltar ao catálogo',
      noProduct: 'Produto não selecionado',
      selectProduct: 'Volta ao catálogo e seleciona um produto.',
      sheet: 'FICHA DO COMPOSTO',
      noIupac: 'Nome IUPAC não indicado',
      physicalProperties: 'Propriedades físico-químicas',
      formula: 'FÓRMULA QUÍMICA',
      molarMass: 'MASSA MOLAR',
      density: 'MASSA VOLÚMICA',
      physicalState: 'ESTADO FÍSICO',
      unavailable: 'Não disponível',
      hazardTitle: 'Classificações de perigo',
      hazardDescription: 'Classificação de acordo com os dados GHS disponíveis.',
      minimize: 'Minimizar −',
      expand: 'Expandir +',
      signalWord: 'Palavra-sinal',
      source: 'Fonte',
      danger: 'Perigo',
      attention: 'Atenção',
      noHazards: 'Sem classificações registadas',
      noHazardsDescription: 'Ainda não existem perigos associados a este produto.',
      incompatibilities: 'Incompatibilidades',
      incompatibilityFallback: 'Consultar informação de incompatibilidade.',
      noIncompatibilities: 'Sem incompatibilidades registadas',
      attentionStatus: 'Atenção',
      sds: 'Fichas de Dados de Segurança',
      sdsDescription: 'Consulta as fichas nas páginas oficiais dos respetivos fornecedores.',
      sdsTitle: 'Ficha de Dados de Segurança',
      supplier: 'Fornecedor',
      language: 'Idioma',
      revision: 'Revisão',
      validation: 'Estado',
      consultSds: 'Consultar FDS ↗',
      missingLink: 'Link não registado',
      noSds: 'Sem FDS associada',
      noSdsDescription: 'Não existe uma ficha de segurança validada e associada a este produto.',
      nistTitle: 'Dados NIST',
      nistDescription: 'Informação físico-química associada ao NIST Chemistry WebBook.',
      nistId: 'IDENTIFICADOR NIST',
      nistName: 'NOME NIST',
      nistFormula: 'FÓRMULA NIST',
      liquid: 'Líquido',
      solid: 'Sólido',
      gas: 'Gasoso',
      unknown: 'Não indicado',
    },
    en: {
      back: 'Back to catalogue',
      noProduct: 'No product selected',
      selectProduct: 'Return to the catalogue and select a product.',
      sheet: 'COMPOUND DATA SHEET',
      noIupac: 'IUPAC name not specified',
      physicalProperties: 'Physicochemical properties',
      formula: 'CHEMICAL FORMULA',
      molarMass: 'MOLAR MASS',
      density: 'DENSITY',
      physicalState: 'PHYSICAL STATE',
      unavailable: 'Not available',
      hazardTitle: 'Hazard classifications',
      hazardDescription: 'Classification according to the available GHS data.',
      minimize: 'Minimize −',
      expand: 'Expand +',
      signalWord: 'Signal word',
      source: 'Source',
      danger: 'Danger',
      attention: 'Warning',
      noHazards: 'No classifications registered',
      noHazardsDescription: 'No hazards are currently associated with this product.',
      incompatibilities: 'Incompatibilities',
      incompatibilityFallback: 'Consult incompatibility information.',
      noIncompatibilities: 'No incompatibilities registered',
      attentionStatus: 'Warning',
      sds: 'Safety Data Sheets',
      sdsDescription: 'Consult the safety sheets on the respective suppliers’ official websites.',
      sdsTitle: 'Safety Data Sheet',
      supplier: 'Supplier',
      language: 'Language',
      revision: 'Revision',
      validation: 'Status',
      consultSds: 'View SDS ↗',
      missingLink: 'No link registered',
      noSds: 'No SDS associated',
      noSdsDescription: 'There is no validated safety sheet associated with this product.',
      nistTitle: 'NIST data',
      nistDescription: 'Physicochemical information associated with the NIST Chemistry WebBook.',
      nistId: 'NIST IDENTIFIER',
      nistName: 'NIST NAME',
      nistFormula: 'NIST FORMULA',
      liquid: 'Liquid',
      solid: 'Solid',
      gas: 'Gas',
      unknown: 'Not specified',
    },
    es: {
      back: 'Volver al catálogo',
      noProduct: 'Ningún producto seleccionado',
      selectProduct: 'Vuelve al catálogo y selecciona un producto.',
      sheet: 'FICHA DEL COMPUESTO',
      noIupac: 'Nombre IUPAC no indicado',
      physicalProperties: 'Propiedades fisicoquímicas',
      formula: 'FÓRMULA QUÍMICA',
      molarMass: 'MASA MOLAR',
      density: 'DENSIDAD',
      physicalState: 'ESTADO FÍSICO',
      unavailable: 'No disponible',
      hazardTitle: 'Clasificaciones de peligro',
      hazardDescription: 'Clasificación según los datos GHS disponibles.',
      minimize: 'Minimizar −',
      expand: 'Expandir +',
      signalWord: 'Palabra de advertencia',
      source: 'Fuente',
      danger: 'Peligro',
      attention: 'Atención',
      noHazards: 'No hay clasificaciones registradas',
      noHazardsDescription: 'Todavía no hay peligros asociados a este producto.',
      incompatibilities: 'Incompatibilidades',
      incompatibilityFallback: 'Consultar información sobre incompatibilidades.',
      noIncompatibilities: 'No hay incompatibilidades registradas',
      attentionStatus: 'Atención',
      sds: 'Fichas de Datos de Seguridad',
      sdsDescription: 'Consulta las fichas en las páginas oficiales de los respectivos proveedores.',
      sdsTitle: 'Ficha de Datos de Seguridad',
      supplier: 'Proveedor',
      language: 'Idioma',
      revision: 'Revisión',
      validation: 'Estado',
      consultSds: 'Consultar FDS ↗',
      missingLink: 'Enlace no registrado',
      noSds: 'No hay FDS asociada',
      noSdsDescription: 'No existe una ficha de seguridad validada y asociada a este producto.',
      nistTitle: 'Datos NIST',
      nistDescription: 'Información fisicoquímica asociada al NIST Chemistry WebBook.',
      nistId: 'IDENTIFICADOR NIST',
      nistName: 'NOMBRE NIST',
      nistFormula: 'FÓRMULA NIST',
      liquid: 'Líquido',
      solid: 'Sólido',
      gas: 'Gaseoso',
      unknown: 'No indicado',
    },
  }

  const text = translations[lang] || translations.pt

  const translatePhysicalState = value => {
    if (!value) return text.unknown

    const state = String(value).toLowerCase()

    if (['liquido', 'líquido', 'liquid'].includes(state)) {
      return text.liquid
    }

    if (['solido', 'sólido', 'solid'].includes(state)) {
      return text.solid
    }

    if (['gasoso', 'gas', 'gaseoso', 'gaseous'].includes(state)) {
      return text.gas
    }

    return value
  }

  const perigosAgrupados = Object.values(
    hazards.reduce((grupos, hazard) => {
      const codigo =
        hazard.codigo_H ||
        hazard.codigo_perigo ||
        hazard.codigo ||
        hazard.classe_perigo ||
        `perigo-${Object.keys(grupos).length}`

      if (!grupos[codigo]) {
        grupos[codigo] = {
          codigo,
          descricao:
            hazard.descricao ||
            hazard.categoria_perigo ||
            hazard.classe_perigo ||
            '',
          pictograma:
            hazard.pictograma_GHS ||
            hazard.pictograma ||
            hazard.codigo_pictograma ||
            '',
          palavraSinal: hazard.palavra_sinal || '',
          fontes: [],
        }
      }

      const fonte = hazard.fonte || hazard.tipo_classificacao

      if (fonte && !grupos[codigo].fontes.includes(fonte)) {
        grupos[codigo].fontes.push(fonte)
      }

      if (!grupos[codigo].descricao) {
        grupos[codigo].descricao =
          hazard.descricao ||
          hazard.categoria_perigo ||
          ''
      }

      return grupos
    }, {}),
  )

  const massaVolumicaFormatada =
    product?.massa_volumica !== null &&
    product?.massa_volumica !== undefined
      ? `${Number(product.massa_volumica).toLocaleString(
          lang === 'en' ? 'en-GB' : lang === 'es' ? 'es-ES' : 'pt-PT',
        )} ${product.unidade_massa_volumica || 'g/cm³'}`
      : text.unavailable

  if (!product) {
    return (
      <section className="page-content">
        <EmptyState
          title={text.noProduct}
          description={text.selectProduct}
        />

        <button
          className="button button-secondary"
          onClick={onBack}
        >
          {text.back}
        </button>
      </section>
    )
  }

  return (
    <section className="page-content">
      <button className="back-button" onClick={onBack}>
        ← {text.back}
      </button>

      <div className="compound-hero">
        <span className="molecule-badge molecule-large">⚗</span>

        <div>
          <span className="eyebrow">{text.sheet}</span>
          <h2>{product.nome_comum}</h2>

          <p>
            {display(product.nome_IUPAC, text.noIupac)}
          </p>

          <div className="tag-row">
            <span>CAS {display(product.CAS)}</span>
            <span>PubChem CID {display(product.pubchem_ID)}</span>
          </div>
        </div>
      </div>

      <PageTitle title={text.physicalProperties} />

      <div className="properties-grid">
        <div>
          <small>{text.formula}</small>
          <strong>{display(product.formula_quimica)}</strong>
        </div>

        <div>
          <small>{text.molarMass}</small>
          <strong>
            {product.massa_molar != null
              ? `${product.massa_molar} g/mol`
              : '—'}
          </strong>
        </div>

        <div>
          <small>{text.density}</small>
          <strong>{massaVolumicaFormatada}</strong>
        </div>

        <div>
          <small>{text.physicalState}</small>
          <strong>{translatePhysicalState(product.estado_fisico)}</strong>
        </div>
      </div>

      <div className="detail-accordion-list">
        <section className="panel detail-accordion">
          <div className="detail-accordion-heading">
            <PageTitle
              title={text.hazardTitle}
              description={text.hazardDescription}
            />

            <button
              type="button"
              className="button button-secondary accordion-toggle"
              onClick={() => setHazardsExpanded(value => !value)}
              aria-expanded={hazardsExpanded}
            >
              {hazardsExpanded ? text.minimize : text.expand}
            </button>
          </div>

          {hazardsExpanded && (
            perigosAgrupados.length ? (
              perigosAgrupados.map(hazard => (
                <div className="data-row" key={hazard.codigo}>
                  <div>
                    {hazard.pictograma && (
                      <img
                        src={`https://pubchem.ncbi.nlm.nih.gov/images/ghs/${hazard.pictograma}.gif`}
                        alt={`GHS pictogram ${hazard.pictograma}`}
                        title={hazard.pictograma}
                        style={{
                          width: '76px',
                          height: '76px',
                          objectFit: 'contain',
                          marginBottom: '8px',
                        }}
                      />
                    )}

                    <strong>
                      {hazard.codigo}
                      {hazard.descricao
                        ? ` — ${hazard.descricao}`
                        : ''}
                    </strong>

                    {hazard.palavraSinal && (
                      <small>
                        {text.signalWord}: {hazard.palavraSinal}
                      </small>
                    )}

                    {hazard.fontes.length > 0 && (
                      <small>
                        {text.source}: {hazard.fontes.join(' · ')}
                      </small>
                    )}
                  </div>

                  <Status
                    variant={
                      hazard.palavraSinal?.toLowerCase() === 'atenção' ||
                      hazard.palavraSinal?.toLowerCase() === 'warning'
                        ? 'warning'
                        : 'danger'
                    }
                  >
                    {hazard.palavraSinal ||
                      (lang === 'en' ? text.danger : text.danger)}
                  </Status>
                </div>
              ))
            ) : (
              <EmptyState
                title={text.noHazards}
                description={text.noHazardsDescription}
              />
            )
          )}
        </section>

        <section className="panel detail-accordion">
          <div className="detail-accordion-heading">
            <PageTitle title={text.incompatibilities} />

            <button
              type="button"
              className="button button-secondary accordion-toggle"
              onClick={() =>
                setIncompatibilitiesExpanded(value => !value)
              }
              aria-expanded={incompatibilitiesExpanded}
            >
              {incompatibilitiesExpanded ? text.minimize : text.expand}
            </button>
          </div>

          {incompatibilitiesExpanded && (
            incompatibilities.length ? (
              incompatibilities.map((item, index) => (
                <div
                  className="data-row data-warning"
                  key={item.incompatibilidade_ID || index}
                >
                  <div>
                    <strong>
                      {display(item.produto_A)} ↔ {display(item.produto_B)}
                    </strong>

                    <small>
                      {display(
                        item.motivo,
                        text.incompatibilityFallback,
                      )}
                    </small>

                    <small>
                      {text.source}: {display(item.fonte)}
                    </small>
                  </div>

                  <Status variant="warning">
                    {display(item.classificacao, text.attentionStatus)}
                  </Status>
                </div>
              ))
            ) : (
              <EmptyState title={text.noIncompatibilities} />
            )
          )}
        </section>
      </div>

      <section className="panel">
        <PageTitle
          title={text.sds}
          description={text.sdsDescription}
        />

        {sheets.length > 0 ? (
          <div className="sds-list">
            {sheets.map(sheet => (
              <div className="sds-item" key={sheet.ficha_ID}>
                <span className="pdf-badge">FDS</span>

                <div className="sds-description">
                  <strong>
                    {display(
                      sheet.forma_apresentacao ||
                      sheet.titulo ||
                      sheet.nome_ficheiro,
                      text.sdsTitle,
                    )}
                  </strong>

                  <small>
                    {text.supplier}: {display(sheet.fornecedor)}
                  </small>

                  <small>
                    {text.language}: {display(sheet.idioma)} ·
                    {' '}{text.revision}: {formatDate(sheet.data_revisao)}
                  </small>

                  <small>
                    {text.validation}: {display(sheet.estado_validacao)}
                  </small>

                  {sheet.observacoes_validacao && (
                    <small>{sheet.observacoes_validacao}</small>
                  )}
                </div>

                {sheet.url_fonte ? (
                  <a
                    className="button button-outline"
                    href={sheet.url_fonte}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {text.consultSds}
                  </a>
                ) : (
                  <span className="sds-link-missing">
                    {text.missingLink}
                  </span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title={text.noSds}
            description={text.noSdsDescription}
          />
        )}
      </section>

      {nist && (
        <section className="panel">
          <PageTitle
            title={text.nistTitle}
            description={text.nistDescription}
          />

          <div className="properties-grid">
            <div>
              <small>{text.nistId}</small>
              <strong>{display(nist.identificador_NIST)}</strong>
            </div>

            <div>
              <small>{text.nistName}</small>
              <strong>{display(nist.nome_NIST)}</strong>
            </div>

            <div>
              <small>{text.nistFormula}</small>
              <strong>{display(nist.formula_NIST)}</strong>
            </div>

            <div>
              <small>{text.molarMass}</small>
              <strong>
                {nist.massa_molar_NIST
                  ? `${nist.massa_molar_NIST} g/mol`
                  : '—'}
              </strong>
            </div>
          </div>
        </section>
      )}
    </section>
  )
}