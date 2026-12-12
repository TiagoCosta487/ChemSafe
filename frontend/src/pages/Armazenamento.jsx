
import { useMemo, useRef, useState } from 'react'
import {
  EmptyState,
  Field,
  PageTitle,
  SelectField,
  Status,
} from '../components/ui/index.jsx'
import {
  display,
  formatDate,
} from '../utils/data.js'

const EMPTY_LOCAL = {
  nome: '',
  tipo_local: 'armario',
  capacidade_maxima: '',
  unidade_capacidade: '',
  temperatura_min: '',
  temperatura_max: '',
  descricao: '',
  local_pai_ID: '',
}

const translations = {
  pt: {
    title: 'Armazenamento',
    description: 'Consulta o inventário e a estrutura dos locais onde os produtos químicos estão guardados.',
    records: 'registos',
    locations: 'locais',
    inventory: 'Inventário',
    storageLocations: 'Locais de armazenamento',
    registeredProducts: 'Produtos registados e respetivas localizações.',
    refresh: 'Atualizar',
    searchInventory: 'Pesquisar produto, CAS ou local...',
    searchLocations: 'Pesquisar nome, tipo ou descrição do local...',
    clear: 'Limpar',
    product: 'Produto',
    cas: 'CAS',
    location: 'Local',
    quantity: 'Quantidade',
    expiry: 'Validade',
    newStorage: 'Novo registo',
    createStorage: 'Registar armazenamento',
    editStorage: 'Editar armazenamento',
    saveStorage: 'Guardar registo',
    filterByLocation: 'Filtrar por local',
    allLocations: 'Todos os locais',
    selectProduct: 'Selecionar produto',
    selectLocation: 'Selecionar local',
    confirmDeleteStorage: 'Queres eliminar este registo de armazenamento?',
    storageCreated: 'Registo de armazenamento criado com sucesso.',
    storageUpdated: 'Registo de armazenamento atualizado com sucesso.',
    storageDeleted: 'Registo de armazenamento eliminado.',
    actions: 'Ações',
    unit: 'Unidade',
    noStorage: 'Sem registos de armazenamento',
    noStorageDescription: 'Os registos de armazenamento aparecerão aqui quando forem associados a produtos e locais.',
    references: 'Referências técnicas de armazenamento',
    referencesDescription: 'Orientações e recomendações associadas aos locais.',
    reference: 'Referência',
    noRecommendation: 'Sem recomendação adicional.',
    source: 'Consultar fonte',
    spaces: 'Consulta os espaços físicos e as respetivas condições de armazenamento.',
    importCsv: 'Importar CSV',
    importing: 'A importar...',
    newLocation: 'Novo local',
    management: 'GESTÃO DE LOCAIS',
    createLocation: 'Criar local',
    editLocation: 'Editar local',
    closeForm: 'Fechar formulário',
    name: 'Nome do local',
    type: 'Tipo de local',
    typePlaceholder: 'Ex.: Armário, sala, frigorífico...',
    capacity: 'Capacidade máxima',
    capacityUnit: 'Unidade da capacidade',
    capacityPlaceholder: 'Ex.: L, kg, unidades',
    minTemp: 'Temperatura mínima (°C)',
    maxTemp: 'Temperatura máxima (°C)',
    parent: 'Local superior',
    noParent: 'Sem local superior',
    descriptionField: 'Descrição',
    csvHint: 'Na importação CSV, utiliza as colunas:',
    cancel: 'Cancelar',
    saving: 'A guardar...',
    save: 'Guardar local',
    capacityLabel: 'CAPACIDADE',
    minTempLabel: 'TEMPERATURA MÍN.',
    maxTempLabel: 'TEMPERATURA MÁX.',
    parentLabel: 'Local superior',
    edit: 'Editar',
    delete: 'Eliminar',
    noLocations: 'Sem locais registados',
    noLocationsDescription: 'Os locais definidos na base de dados serão apresentados aqui.',
    permission: 'A consulta está disponível para todos os utilizadores. A criação, importação, edição e eliminação de locais são reservadas ao administrador.',
    noResults: 'Nenhum resultado encontrado',
    noResultsDescription: 'Não existem registos que correspondam à pesquisa.',
    localCreated: 'Local criado com sucesso.',
    localUpdated: 'Local atualizado com sucesso.',
    localDeleted: 'Local eliminado.',
    confirmDelete: 'Queres eliminar o local',
    importSuccess: 'Importação concluída',
    subLocations: 'sublocais',
    level: 'Nível',
    mainLocation: 'Local principal',
  },

  en: {
    title: 'Storage',
    description: 'View the inventory and the structure of locations where chemical products are stored.',
    records: 'records',
    locations: 'locations',
    inventory: 'Inventory',
    storageLocations: 'Storage locations',
    registeredProducts: 'Registered products and their locations.',
    refresh: 'Refresh',
    searchInventory: 'Search product, CAS or location...',
    searchLocations: 'Search location name, type or description...',
    clear: 'Clear',
    product: 'Product',
    cas: 'CAS',
    location: 'Location',
    quantity: 'Quantity',
    expiry: 'Expiry date',
    newStorage: 'New record',
    createStorage: 'Register storage',
    editStorage: 'Edit storage',
    saveStorage: 'Save record',
    filterByLocation: 'Filter by location',
    allLocations: 'All locations',
    selectProduct: 'Select product',
    selectLocation: 'Select location',
    confirmDeleteStorage: 'Do you want to delete this storage record?',
    storageCreated: 'Storage record created successfully.',
    storageUpdated: 'Storage record updated successfully.',
    storageDeleted: 'Storage record deleted.',
    actions: 'Actions',
    unit: 'Unit',
    noStorage: 'No storage records',
    noStorageDescription: 'Storage records will appear here once products are associated with locations.',
    references: 'Technical storage references',
    referencesDescription: 'Guidelines and recommendations associated with locations.',
    reference: 'Reference',
    noRecommendation: 'No additional recommendation.',
    source: 'View source',
    spaces: 'View physical spaces and their storage conditions.',
    importCsv: 'Import CSV',
    importing: 'Importing...',
    newLocation: 'New location',
    management: 'LOCATION MANAGEMENT',
    createLocation: 'Create location',
    editLocation: 'Edit location',
    closeForm: 'Close form',
    name: 'Location name',
    type: 'Location type',
    typePlaceholder: 'E.g. Cabinet, room, refrigerator...',
    capacity: 'Maximum capacity',
    capacityUnit: 'Capacity unit',
    capacityPlaceholder: 'E.g. L, kg, units',
    minTemp: 'Minimum temperature (°C)',
    maxTemp: 'Maximum temperature (°C)',
    parent: 'Parent location',
    noParent: 'No parent location',
    descriptionField: 'Description',
    csvHint: 'For CSV import, use the following columns:',
    cancel: 'Cancel',
    saving: 'Saving...',
    save: 'Save location',
    capacityLabel: 'CAPACITY',
    minTempLabel: 'MIN. TEMPERATURE',
    maxTempLabel: 'MAX. TEMPERATURE',
    parentLabel: 'Parent location',
    edit: 'Edit',
    delete: 'Delete',
    noLocations: 'No locations registered',
    noLocationsDescription: 'Locations defined in the database will be displayed here.',
    permission: 'Viewing is available to all users. Creating, importing, editing and deleting locations are restricted to administrators.',
    noResults: 'No results found',
    noResultsDescription: 'No records match your search.',
    localCreated: 'Location created successfully.',
    localUpdated: 'Location updated successfully.',
    localDeleted: 'Location deleted.',
    confirmDelete: 'Do you want to delete the location',
    importSuccess: 'Import completed',
    subLocations: 'sublocations',
    level: 'Level',
    mainLocation: 'Main location',
  },

  es: {
    title: 'Almacenamiento',
    description: 'Consulta el inventario y la estructura de los lugares donde se almacenan los productos químicos.',
    records: 'registros',
    locations: 'ubicaciones',
    inventory: 'Inventario',
    storageLocations: 'Lugares de almacenamiento',
    registeredProducts: 'Productos registrados y sus respectivas ubicaciones.',
    refresh: 'Actualizar',
    searchInventory: 'Buscar producto, CAS o ubicación...',
    searchLocations: 'Buscar nombre, tipo o descripción del lugar...',
    clear: 'Limpiar',
    product: 'Producto',
    cas: 'CAS',
    location: 'Ubicación',
    quantity: 'Cantidad',
    expiry: 'Caducidad',
    newStorage: 'Nuevo registro',
    createStorage: 'Registrar almacenamiento',
    editStorage: 'Editar almacenamiento',
    saveStorage: 'Guardar registro',
    filterByLocation: 'Filtrar por ubicación',
    allLocations: 'Todas las ubicaciones',
    selectProduct: 'Seleccionar producto',
    selectLocation: 'Seleccionar ubicación',
    confirmDeleteStorage: '¿Quieres eliminar este registro de almacenamiento?',
    storageCreated: 'Registro creado correctamente.',
    storageUpdated: 'Registro actualizado correctamente.',
    storageDeleted: 'Registro eliminado correctamente.',
    actions: 'Acciones',
    unit: 'Unidad',
    noStorage: 'No hay registros de almacenamiento',
    noStorageDescription: 'Los registros aparecerán aquí cuando los productos estén asociados a ubicaciones.',
    references: 'Referencias técnicas de almacenamiento',
    referencesDescription: 'Orientaciones y recomendaciones asociadas a las ubicaciones.',
    reference: 'Referencia',
    noRecommendation: 'Sin recomendaciones adicionales.',
    source: 'Consultar fuente',
    spaces: 'Consulta los espacios físicos y sus condiciones de almacenamiento.',
    importCsv: 'Importar CSV',
    importing: 'Importando...',
    newLocation: 'Nueva ubicación',
    management: 'GESTIÓN DE UBICACIONES',
    createLocation: 'Crear ubicación',
    editLocation: 'Editar ubicación',
    closeForm: 'Cerrar formulario',
    name: 'Nombre del lugar',
    type: 'Tipo de lugar',
    typePlaceholder: 'Ej.: Armario, sala, frigorífico...',
    capacity: 'Capacidad máxima',
    capacityUnit: 'Unidad de capacidad',
    capacityPlaceholder: 'Ej.: L, kg, unidades',
    minTemp: 'Temperatura mínima (°C)',
    maxTemp: 'Temperatura máxima (°C)',
    parent: 'Ubicación superior',
    noParent: 'Sin ubicación superior',
    descriptionField: 'Descripción',
    csvHint: 'Para importar CSV, utiliza las columnas:',
    cancel: 'Cancelar',
    saving: 'Guardando...',
    save: 'Guardar ubicación',
    capacityLabel: 'CAPACIDAD',
    minTempLabel: 'TEMPERATURA MÍN.',
    maxTempLabel: 'TEMPERATURA MÁX.',
    parentLabel: 'Ubicación superior',
    edit: 'Editar',
    delete: 'Eliminar',
    noLocations: 'No hay ubicaciones registradas',
    noLocationsDescription: 'Las ubicaciones definidas en la base de datos se mostrarán aquí.',
    permission: 'La consulta está disponible para todos los usuarios. La creación, importación, edición y eliminación están reservadas al administrador.',
    noResults: 'No se encontraron resultados',
    noResultsDescription: 'No hay registros que coincidan con tu búsqueda.',
    localCreated: 'Ubicación creada correctamente.',
    localUpdated: 'Ubicación actualizada correctamente.',
    localDeleted: 'Ubicación eliminada.',
    confirmDelete: '¿Quieres eliminar la ubicación',
    importSuccess: 'Importación completada',
    subLocations: 'sububicaciones',
    level: 'Nivel',
    mainLocation: 'Ubicación principal',
  },
}

export default function Armazenamento({
  storage = [],
  locations = [],
  references = [],
  isAdmin,
  request,
  onRefresh,
  flash,
  fail,
  lang = 'pt',
}) {
  const text = translations[lang] || translations.pt

  const [tab, setTab] = useState('inventario')
  const [inventorySearch, setInventorySearch] = useState('')
  const [inventoryLocationFilter, setInventoryLocationFilter] = useState('')
  const [locationSearch, setLocationSearch] = useState('')

  const [editing, setEditing] = useState(null)
  const [storageEditing, setStorageEditing] = useState(null)

  const [storageForm, setStorageForm] = useState({
    produto_ID: '',
    local_ID: '',
    quantidade: '',
    unidade: 'g',
    data_validade: '',
  })

  const [storageSaving, setStorageSaving] = useState(false)

  const [form, setForm] = useState(EMPTY_LOCAL)
  const [saving, setSaving] = useState(false)
  const [importing, setImporting] = useState(false)

  const fileRef = useRef(null)

  // Produtos disponíveis no inventário.
  const storageProducts = useMemo(() => {
    const unique = new Map()

    storage.forEach(item => {
      if (item.produto_ID && !unique.has(String(item.produto_ID))) {
        unique.set(String(item.produto_ID), {
          produto_ID: item.produto_ID,
          nome: item.produto || item.nome_comum || item.produto_nome,
          CAS: item.CAS,
        })
      }
    })

    return Array.from(unique.values()).sort((a, b) =>
      String(a.nome || '').localeCompare(
        String(b.nome || ''),
        lang,
        { sensitivity: 'base' },
      ),
    )
  }, [storage, lang])

  // Pesquisa e filtro do inventário.
  const filteredStorage = useMemo(() => {
    const term = inventorySearch.trim().toLocaleLowerCase()

    return storage.filter(item => {
      const values = [
        item.produto,
        item.nome_comum,
        item.produto_nome,
        item.CAS,
        item.local,
        item.local_armazenamento,
        item.nome_local,
        item.local_nome,
        item.quantidade,
        item.unidade,
      ]

      const matchesSearch =
        !term ||
        values
          .map(value => display(value, ''))
          .join(' ')
          .toLocaleLowerCase()
          .includes(term)

      const matchesLocation =
        !inventoryLocationFilter ||
        String(item.local_ID) === String(inventoryLocationFilter)

      return matchesSearch && matchesLocation
    })
  }, [storage, inventorySearch, inventoryLocationFilter])

  // Constrói a árvore hierárquica dos locais.
  const locationTree = useMemo(() => {
    const nodes = locations.map(location => ({
      ...location,
      children: [],
    }))

    const byId = new Map(
      nodes.map(location => [
        String(location.local_ID),
        location,
      ]),
    )

    const parentById = new Map()

    nodes.forEach(location => {
      const id = String(location.local_ID)
      const parentId = location.local_pai_ID

      if (
        parentId == null ||
        parentId === '' ||
        !byId.has(String(parentId)) ||
        String(parentId) === id
      ) {
        parentById.set(id, null)
      } else {
        parentById.set(id, String(parentId))
      }
    })

    nodes.forEach(location => {
      const id = String(location.local_ID)
      const visited = new Set([id])
      let parentId = parentById.get(id)

      while (parentId !== null) {
        if (visited.has(parentId)) {
          parentById.set(id, null)
          break
        }

        visited.add(parentId)
        parentId = parentById.get(parentId) ?? null
      }
    })

    const roots = []

    nodes.forEach(location => {
      const id = String(location.local_ID)
      const parentId = parentById.get(id)

      if (parentId === null) {
        roots.push(location)
      } else {
        byId.get(parentId).children.push(location)
      }
    })

    function sortTree(items) {
      items.sort((a, b) =>
        String(a.nome || '').localeCompare(
          String(b.nome || ''),
          lang,
          { sensitivity: 'base' },
        ),
      )

      items.forEach(item => sortTree(item.children))
    }

    sortTree(roots)
    return roots
  }, [locations, lang])

  // Pesquisa mantendo visíveis os locais superiores dos resultados.
  const filteredLocationTree = useMemo(() => {
    const term = locationSearch.trim().toLocaleLowerCase()

    if (!term) return locationTree

    function filterTree(items) {
      return items.reduce((result, location) => {
        const values = [
          location.nome,
          location.tipo_local,
          location.descricao,
          location.local_superior,
        ]

        const matches = values
          .map(value => display(value, ''))
          .join(' ')
          .toLocaleLowerCase()
          .includes(term)

        const matchingChildren = filterTree(location.children)

        if (matches || matchingChildren.length > 0) {
          result.push({
            ...location,
            children: matchingChildren,
          })
        }

        return result
      }, [])
    }

    return filterTree(locationTree)
  }, [locationTree, locationSearch])

  // Identifica os descendentes de cada local.
  const descendantIds = useMemo(() => {
    const result = new Map()

    function collectDescendants(location) {
      const ids = new Set()

      function visit(children) {
        children.forEach(child => {
          ids.add(String(child.local_ID))
          visit(child.children)
        })
      }

      visit(location.children)
      result.set(String(location.local_ID), ids)

      location.children.forEach(collectDescendants)
    }

    locationTree.forEach(collectDescendants)
    return result
  }, [locationTree])

  // Impede escolher o próprio local ou um descendente como superior.
  const availableParentLocations = useMemo(() => {
    if (editing === 'new' || editing == null) {
      return locations
    }

    const excluded = new Set([
      String(editing),
      ...(descendantIds.get(String(editing)) || []),
    ])

    return locations.filter(
      location => !excluded.has(String(location.local_ID)),
    )
  }, [locations, editing, descendantIds])

  // Gestão dos registos de armazenamento.
  function startStorageCreate() {
    setStorageEditing('new')
    setStorageForm({
      produto_ID: '',
      local_ID: '',
      quantidade: '',
      unidade: 'g',
      data_validade: '',
    })
  }

  function startStorageEdit(item) {
    setStorageEditing(item.armazenamento_ID)
    setStorageForm({
      produto_ID: String(item.produto_ID),
      local_ID: String(item.local_ID),
      quantidade: item.quantidade ?? '',
      unidade: item.unidade || 'g',
      data_validade: item.data_validade
        ? String(item.data_validade).slice(0, 10)
        : '',
    })
  }

  function closeStorageForm() {
    setStorageEditing(null)
    setStorageForm({
      produto_ID: '',
      local_ID: '',
      quantidade: '',
      unidade: 'g',
      data_validade: '',
    })
  }

  async function saveStorage(event) {
    event.preventDefault()

    if (
      !storageForm.produto_ID ||
      !storageForm.local_ID ||
      storageForm.quantidade === '' ||
      Number(storageForm.quantidade) <= 0 ||
      !storageForm.unidade.trim()
    ) {
      fail(new Error('Preenche os campos obrigatórios corretamente.'))
      return
    }

    setStorageSaving(true)

    try {
      const payload = {
        produto_ID: Number(storageForm.produto_ID),
        local_ID: Number(storageForm.local_ID),
        quantidade: Number(storageForm.quantidade),
        unidade: storageForm.unidade.trim(),
        data_validade: storageForm.data_validade || null,
      }

      const isNew = storageEditing === 'new'

      await request(
        isNew
          ? '/armazenamento'
          : `/armazenamento/${storageEditing}`,
        {
          method: isNew ? 'POST' : 'PUT',
          body: JSON.stringify(payload),
        },
      )

      closeStorageForm()
      await onRefresh()
      flash(isNew ? text.storageCreated : text.storageUpdated)
    } catch (error) {
      fail(error)
    } finally {
      setStorageSaving(false)
    }
  }

  async function deleteStorage(item) {
    const confirmed = window.confirm(
      `${text.confirmDeleteStorage}\n${item.produto} — ${item.local}`,
    )

    if (!confirmed) return

    try {
      await request(`/armazenamento/${item.armazenamento_ID}`, {
        method: 'DELETE',
      })

      await onRefresh()
      flash(text.storageDeleted)
    } catch (error) {
      fail(error)
    }
  }

  // Gestão dos locais.
  function startCreate() {
    setEditing('new')
    setForm({ ...EMPTY_LOCAL })
  }

  function startEdit(local) {
    setEditing(local.local_ID)
    setForm({
      nome: local.nome || '',
      tipo_local: local.tipo_local || '',
      capacidade_maxima: local.capacidade_maxima ?? '',
      unidade_capacidade: local.unidade_capacidade || '',
      temperatura_min: local.temperatura_min ?? '',
      temperatura_max: local.temperatura_max ?? '',
      descricao: local.descricao || '',
      local_pai_ID: local.local_pai_ID ?? '',
    })
  }

  function closeForm() {
    setEditing(null)
    setForm({ ...EMPTY_LOCAL })
  }

  async function saveLocal(event) {
    event.preventDefault()

    if (
      form.temperatura_min !== '' &&
      form.temperatura_max !== '' &&
      Number(form.temperatura_min) > Number(form.temperatura_max)
    ) {
      fail(new Error('A temperatura mínima não pode ser superior à máxima.'))
      return
    }

    setSaving(true)

    const payload = {
      ...form,
      capacidade_maxima:
        form.capacidade_maxima === ''
          ? null
          : Number(form.capacidade_maxima),
      temperatura_min:
        form.temperatura_min === ''
          ? null
          : Number(form.temperatura_min),
      temperatura_max:
        form.temperatura_max === ''
          ? null
          : Number(form.temperatura_max),
      local_pai_ID:
        form.local_pai_ID === ''
          ? null
          : Number(form.local_pai_ID),
    }

    try {
      await request(
        editing === 'new'
          ? '/locais'
          : `/locais/${editing}`,
        {
          method: editing === 'new' ? 'POST' : 'PUT',
          body: JSON.stringify(payload),
        },
      )

      const wasNew = editing === 'new'
      closeForm()
      await onRefresh()
      flash(wasNew ? text.localCreated : text.localUpdated)
    } catch (error) {
      fail(error)
    } finally {
      setSaving(false)
    }
  }

  async function deleteLocal(local) {
    if (!window.confirm(`${text.confirmDelete} "${local.nome}"?`)) {
      return
    }

    try {
      await request(`/locais/${local.local_ID}`, {
        method: 'DELETE',
      })

      await onRefresh()
      flash(text.localDeleted)
    } catch (error) {
      fail(error)
    }
  }

  async function importCSV(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setImporting(true)

    try {
      const csv = await file.text()

      const result = await request('/locais/importar', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/csv',
        },
        body: csv,
      })

      await onRefresh()
      flash(
        result.mensagem ||
          `${text.importSuccess}: ${result.total_importados || 0}`,
      )
    } catch (error) {
      fail(error)
    } finally {
      setImporting(false)
      event.target.value = ''
    }
  }

  // Apresenta recursivamente os locais e os respetivos sublocais.
  function renderLocationNodes(items, depth = 0) {
    return items.map(location => (
      <div
        className="location-tree-node"
        key={location.local_ID}
      >
        <article
          className={`location-card ${
            depth === 0
              ? 'location-card-root'
              : 'location-card-child'
          }`}
        >
          <div className="location-card-top">
            <span className="location-icon">
              {depth === 0 ? '⌖' : '↳'}
            </span>

            <Status>
              {display(location.tipo_local, text.location)}
            </Status>

            <span className="location-level">
              {text.level} {depth + 1}
            </span>
          </div>

          <h3>{location.nome}</h3>
          <p>{display(location.descricao, '—')}</p>

          <div className="location-details">
            <div>
              <small>{text.capacityLabel}</small>
              <strong>
                {location.capacidade_maxima == null
                  ? '—'
                  : `${location.capacidade_maxima} ${location.unidade_capacidade || ''}`}
              </strong>
            </div>

            <div>
              <small>{text.minTempLabel}</small>
              <strong>
                {location.temperatura_min == null
                  ? '—'
                  : `${location.temperatura_min} °C`}
              </strong>
            </div>

            <div>
              <small>{text.maxTempLabel}</small>
              <strong>
                {location.temperatura_max == null
                  ? '—'
                  : `${location.temperatura_max} °C`}
              </strong>
            </div>
          </div>

          {location.local_superior && (
            <small className="location-parent">
              {text.parentLabel}: {location.local_superior}
            </small>
          )}

          {location.children.length > 0 && (
            <small className="location-children-count">
              {location.children.length} {text.subLocations}
            </small>
          )}

          {isAdmin && (
            <div className="location-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => startEdit(location)}
              >
                {text.edit}
              </button>

              <button
                type="button"
                className="button button-danger"
                onClick={() => deleteLocal(location)}
              >
                {text.delete}
              </button>
            </div>
          )}
        </article>

        {location.children.length > 0 && (
          <div className="location-tree-children">
            {renderLocationNodes(location.children, depth + 1)}
          </div>
        )}
      </div>
    ))
  }

  return (
    <section className="page-content">
      <PageTitle
        title={text.title}
        description={text.description}
        action={
          <Status>
            {storage.length} {text.records} · {locations.length} {text.locations}
          </Status>
        }
      />

      <div
        className="section-tabs"
        role="tablist"
        aria-label={text.title}
      >
        <button
          type="button"
          className={tab === 'inventario' ? 'active' : ''}
          onClick={() => setTab('inventario')}
        >
          {text.inventory}
        </button>

        <button
          type="button"
          className={tab === 'locais' ? 'active' : ''}
          onClick={() => setTab('locais')}
        >
          {text.storageLocations}
        </button>
      </div>

      {/* INVENTÁRIO */}
      {tab === 'inventario' && (
        <>
          <div className="toolbar">
            <span className="muted-copy">
              {text.registeredProducts}
            </span>

            <div className="toolbar-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={onRefresh}
              >
                ↻ {text.refresh}
              </button>

              {isAdmin && (
                <button
                  type="button"
                  className="button button-primary"
                  onClick={startStorageCreate}
                >
                  + {text.newStorage}
                </button>
              )}
            </div>
          </div>

          <div className="search-bar">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              value={inventorySearch}
              onChange={event => setInventorySearch(event.target.value)}
              placeholder={text.searchInventory}
              aria-label={text.searchInventory}
            />

            {inventorySearch && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setInventorySearch('')}
              >
                {text.clear}
              </button>
            )}
          </div>

          <label
            className="field"
            style={{ maxWidth: '360px', marginBottom: '18px' }}
          >
            <span>{text.filterByLocation}</span>
            <select
              value={inventoryLocationFilter}
              onChange={event =>
                setInventoryLocationFilter(event.target.value)
              }
            >
              <option value="">{text.allLocations}</option>
              {locations.map(local => (
                <option key={local.local_ID} value={local.local_ID}>
                  {local.nome}
                </option>
              ))}
            </select>
          </label>

          {/* FORMULÁRIO DE ARMAZENAMENTO */}
          {storageEditing !== null && isAdmin && (
            <form
              className="panel local-form"
              onSubmit={saveStorage}
            >
              <div className="form-heading">
                <div>
                  <span className="eyebrow">{text.management}</span>
                  <h3>
                    {storageEditing === 'new'
                      ? text.createStorage
                      : text.editStorage}
                  </h3>
                </div>

                <button
                  type="button"
                  className="icon-button"
                  onClick={closeStorageForm}
                  aria-label={text.closeForm}
                >
                  ×
                </button>
              </div>

              <div className="form-grid">
                <label className="field">
                  <span>{text.product}</span>
                  <select
                    value={storageForm.produto_ID}
                    onChange={event =>
                      setStorageForm({
                        ...storageForm,
                        produto_ID: event.target.value,
                      })
                    }
                    required
                  >
                    <option value="">{text.selectProduct}</option>
                    {storageProducts.map(product => (
                      <option
                        key={product.produto_ID}
                        value={product.produto_ID}
                      >
                        {product.nome || `Produto ${product.produto_ID}`}
                        {product.CAS ? ` (${product.CAS})` : ''}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>{text.location}</span>
                  <select
                    value={storageForm.local_ID}
                    onChange={event =>
                      setStorageForm({
                        ...storageForm,
                        local_ID: event.target.value,
                      })
                    }
                    required
                  >
                    <option value="">{text.selectLocation}</option>
                    {locations.map(local => (
                      <option key={local.local_ID} value={local.local_ID}>
                        {local.nome}
                      </option>
                    ))}
                  </select>
                </label>

                <Field
                  label={text.quantity}
                  type="number"
                  min="0.001"
                  step="0.001"
                  value={storageForm.quantidade}
                  onChange={event =>
                    setStorageForm({
                      ...storageForm,
                      quantidade: event.target.value,
                    })
                  }
                  required
                />

                <Field
                  label={text.unit}
                  value={storageForm.unidade}
                  onChange={event =>
                    setStorageForm({
                      ...storageForm,
                      unidade: event.target.value,
                    })
                  }
                  required
                />

                <Field
                  label={text.expiry}
                  type="date"
                  value={storageForm.data_validade}
                  onChange={event =>
                    setStorageForm({
                      ...storageForm,
                      data_validade: event.target.value,
                    })
                  }
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={closeStorageForm}
                >
                  {text.cancel}
                </button>

                <button
                  type="submit"
                  className="button button-primary"
                  disabled={storageSaving}
                >
                  {storageSaving ? text.saving : text.saveStorage}
                </button>
              </div>
            </form>
          )}

          {/* TABELA DO INVENTÁRIO */}
          {filteredStorage.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{text.product}</th>
                    <th>{text.cas}</th>
                    <th>{text.location}</th>
                    <th>{text.quantity}</th>
                    <th>{text.expiry}</th>
                    {isAdmin && <th>{text.actions}</th>}
                  </tr>
                </thead>

                <tbody>
                  {filteredStorage.map((item, index) => (
                    <tr key={item.armazenamento_ID || index}>
                      <td>
                        <strong>
                          {display(
                            item.produto ||
                              item.nome_comum ||
                              item.produto_nome,
                          )}
                        </strong>
                      </td>

                      <td>{display(item.CAS)}</td>

                      <td>
                        {display(
                          item.local ||
                            item.local_armazenamento ||
                            item.nome_local ||
                            item.local_nome,
                        )}
                      </td>

                      <td>
                        {display(item.quantidade)}{' '}
                        {display(item.unidade, '')}
                      </td>

                      <td>{formatDate(item.data_validade)}</td>

                      {isAdmin && (
                        <td>
                          <div className="form-actions">
                            <button
                              type="button"
                              className="button button-outline"
                              onClick={() => startStorageEdit(item)}
                            >
                              {text.edit}
                            </button>

                            <button
                              type="button"
                              className="button button-danger"
                              onClick={() => deleteStorage(item)}
                            >
                              {text.delete}
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title={storage.length ? text.noResults : text.noStorage}
              description={
                storage.length
                  ? text.noResultsDescription
                  : text.noStorageDescription
              }
            />
          )}

          {/* REFERÊNCIAS TÉCNICAS */}
          {references.length > 0 && (
            <section className="panel references-panel">
              <PageTitle
                title={text.references}
                description={text.referencesDescription}
              />

              <div className="reference-grid">
                {references.map((reference, index) => (
                  <article
                    className="reference-card"
                    key={reference.referencia_ID || index}
                  >
                    <Status>
                      {display(reference.entidade, text.reference)}
                    </Status>

                    <h3>{display(reference.titulo)}</h3>

                    <p>
                      {display(
                        reference.recomendacao,
                        text.noRecommendation,
                      )}
                    </p>

                    <small>{display(reference.secao)}</small>

                    {reference.url && (
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {text.source} ↗
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* LOCAIS DE ARMAZENAMENTO */}
      {tab === 'locais' && (
        <>
          <div className="toolbar">
            <span className="muted-copy">
              {text.spaces}
            </span>

            {isAdmin && (
              <div className="toolbar-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => fileRef.current?.click()}
                  disabled={importing}
                >
                  {importing ? text.importing : text.importCsv}
                </button>

                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv,text/csv"
                  hidden
                  onChange={importCSV}
                />

                <button
                  type="button"
                  className="button button-primary"
                  onClick={startCreate}
                >
                  ＋ {text.newLocation}
                </button>
              </div>
            )}
          </div>

          <div className="search-bar">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              value={locationSearch}
              onChange={event => setLocationSearch(event.target.value)}
              placeholder={text.searchLocations}
              aria-label={text.searchLocations}
            />

            {locationSearch && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setLocationSearch('')}
              >
                {text.clear}
              </button>
            )}
          </div>

          {/* FORMULÁRIO DE CRIAÇÃO E EDIÇÃO DOS LOCAIS */}
          {editing !== null && isAdmin && (
            <form
              className="panel local-form"
              onSubmit={saveLocal}
            >
              <div className="form-heading">
                <div>
                  <span className="eyebrow">
                    {text.management}
                  </span>

                  <h3>
                    {editing === 'new'
                      ? text.createLocation
                      : text.editLocation}
                  </h3>
                </div>

                <button
                  type="button"
                  className="icon-button"
                  onClick={closeForm}
                  aria-label={text.closeForm}
                >
                  ×
                </button>
              </div>

              <div className="form-grid">
                <Field
                  label={text.name}
                  value={form.nome}
                  onChange={event =>
                    setForm({ ...form, nome: event.target.value })
                  }
                  required
                />

                <Field
                  label={text.type}
                  value={form.tipo_local}
                  onChange={event =>
                    setForm({ ...form, tipo_local: event.target.value })
                  }
                  required
                  placeholder={text.typePlaceholder}
                />

                <Field
                  label={text.capacity}
                  type="number"
                  min="0"
                  step="any"
                  value={form.capacidade_maxima}
                  onChange={event =>
                    setForm({
                      ...form,
                      capacidade_maxima: event.target.value,
                    })
                  }
                />

                <Field
                  label={text.capacityUnit}
                  value={form.unidade_capacidade}
                  onChange={event =>
                    setForm({
                      ...form,
                      unidade_capacidade: event.target.value,
                    })
                  }
                  placeholder={text.capacityPlaceholder}
                />

                <Field
                  label={text.minTemp}
                  type="number"
                  step="any"
                  value={form.temperatura_min}
                  onChange={event =>
                    setForm({
                      ...form,
                      temperatura_min: event.target.value,
                    })
                  }
                />

                <Field
                  label={text.maxTemp}
                  type="number"
                  step="any"
                  value={form.temperatura_max}
                  onChange={event =>
                    setForm({
                      ...form,
                      temperatura_max: event.target.value,
                    })
                  }
                />

                <SelectField
                  label={text.parent}
                  value={form.local_pai_ID}
                  onChange={event =>
                    setForm({
                      ...form,
                      local_pai_ID: event.target.value,
                    })
                  }
                >
                  <option value="">{text.noParent}</option>

                  {availableParentLocations.map(local => (
                    <option
                      key={local.local_ID}
                      value={local.local_ID}
                    >
                      {local.nome}
                    </option>
                  ))}
                </SelectField>

                <label className="field field-full">
                  <span>{text.descriptionField}</span>

                  <textarea
                    rows="3"
                    value={form.descricao}
                    onChange={event =>
                      setForm({
                        ...form,
                        descricao: event.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <p className="form-hint">
                {text.csvHint}
                {' '}codigo_local; nome; tipo_local; capacidade_maxima;
                unidade_capacidade; temperatura_min; temperatura_max;
                descricao; local_pai_nome.
              </p>

              <div className="form-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={closeForm}
                >
                  {text.cancel}
                </button>

                <button
                  type="submit"
                  className="button button-primary"
                  disabled={saving}
                >
                  {saving ? text.saving : text.save}
                </button>
              </div>
            </form>
          )}

          {/* ÁRVORE HIERÁRQUICA DOS LOCAIS */}
          {filteredLocationTree.length > 0 ? (
            <div className="location-tree">
              {renderLocationNodes(filteredLocationTree)}
            </div>
          ) : (
            <EmptyState
              title={
                locations.length
                  ? text.noResults
                  : text.noLocations
              }
              description={
                locations.length
                  ? text.noResultsDescription
                  : text.noLocationsDescription
              }
            />
          )}

          {!isAdmin && (
            <p className="permission-note">
              {text.permission}
            </p>
          )}
        </>
      )}
    </section>
  )
}
