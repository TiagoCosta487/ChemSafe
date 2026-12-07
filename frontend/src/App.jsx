import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')

const NAVIGATION = [
  { id: 'inicio', label: 'Painel', icon: '⌂', group: 'principal' },
  { id: 'catalogo', label: 'Catálogo químico', icon: '⚗', group: 'principal' },
  { id: 'listas', label: 'As minhas listas', icon: '▤', group: 'principal' },
  { id: 'armazenamento', label: 'Armazenamento', icon: '▦', group: 'laboratorio' },
  { id: 'locais', label: 'Locais', icon: '⌖', group: 'laboratorio' },
  { id: 'pubchem', label: 'Pesquisa PubChem', icon: '⌕', group: 'dados' },
  { id: 'traducao', label: 'Tradução', icon: '文', group: 'dados' },
  { id: 'admin', label: 'Centro de dados', icon: '⚙', group: 'admin', admin: true },
  { id: 'perfil', label: 'Perfil', icon: '◉', group: 'conta' },
]

const ECHA_IMPORTS = [
  {
    path: '/echa/importar',
    title: 'Classificações harmonizadas CLP',
    description: 'Importa classificações, categorias de perigo e informação harmonizada da lista CLP.',
    tag: 'CLP',
  },
  {
    path: '/echa/svhc/importar',
    title: 'Candidate List — SVHC',
    description: 'Importa substâncias que suscitam elevada preocupação.',
    tag: 'SVHC',
  },
  {
    path: '/echa/anexo-xiv/importar',
    title: 'REACH — Anexo XIV',
    description: 'Importa substâncias sujeitas a autorização.',
    tag: 'ANEXO XIV',
  },
  {
    path: '/echa/anexo-xvii/importar',
    title: 'REACH — Anexo XVII',
    description: 'Importa substâncias sujeitas a restrições.',
    tag: 'ANEXO XVII',
  },
]

const EMPTY_AUTH = {
  email: '',
  password: '',
  nome_utilizador: '',
  idioma: 'pt',
}

function getArray(data, ...keys) {
  if (Array.isArray(data)) return data

  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key]
  }

  return []
}

function display(value, fallback = '—') {
  return value === null || value === undefined || value === ''
    ? fallback
    : value
}

function formatDate(value) {
  if (!value) return '—'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)

  return date.toLocaleDateString('pt-PT')
}

function PageTitle({ eyebrow = 'CHEMSAFE', title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="heading-action">{action}</div>}
    </div>
  )
}

function Field({ label, hint, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
      {hint && <small>{hint}</small>}
    </label>
  )
}

function SelectField({ label, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...props}>{children}</select>
    </label>
  )
}

function EmptyState({ title = 'Sem dados para apresentar', description }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">⌕</span>
      <strong>{title}</strong>
      {description && <p>{description}</p>}
    </div>
  )
}

function Status({ children, variant = 'neutral' }) {
  return <span className={`status status-${variant}`}>{children}</span>
}

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('chemsafe-token') || '',
  )
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('inicio')
  const [theme, setTheme] = useState(
    () => localStorage.getItem('chemsafe-theme') || 'dark',
  )
  const [lang, setLang] = useState(
    () => localStorage.getItem('chemsafe-lang') || 'pt',
  )

  const [loading, setLoading] = useState(false)
  const [busyAction, setBusyAction] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [products, setProducts] = useState([])
  const [lists, setLists] = useState([])
  const [locations, setLocations] = useState([])
  const [storage, setStorage] = useState([])
  const [storageReferences, setStorageReferences] = useState([])
  const [incompatibilities, setIncompatibilities] = useState([])

  const [query, setQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [hazards, setHazards] = useState([])
  const [safetySheets, setSafetySheets] = useState([])
  const [productNist, setProductNist] = useState(null)
  const [selectedList, setSelectedList] = useState(null)
  const [listProducts, setListProducts] = useState([])

  const [authMode, setAuthMode] = useState('login')
  const [auth, setAuth] = useState(EMPTY_AUTH)

  const [listForm, setListForm] = useState({
    nome: '',
    descricao: '',
    cor: '#38a968',
  })

  const [pubchemTerm, setPubchemTerm] = useState('')
  const [pubchemResults, setPubchemResults] = useState([])

  const [candidates, setCandidates] = useState([])
  const [candidateEdits, setCandidateEdits] = useState({})
  const [rejectReasons, setRejectReasons] = useState({})

  const [nistTerm, setNistTerm] = useState('')
  const [nistResult, setNistResult] = useState(null)
  const [nistProductId, setNistProductId] = useState('')

  const [translation, setTranslation] = useState({
    texto: '',
    idioma_destino: 'EN-GB',
  })
  const [translationResult, setTranslationResult] = useState(null)

  const [adminTab, setAdminTab] = useState('fontes')

  const isAdmin = user?.papel === 'administrador'

  const pageNames = {
    inicio: 'Painel',
    catalogo: 'Catálogo químico',
    detalhe: selectedProduct?.nome_comum || 'Detalhe do composto',
    listas: 'As minhas listas',
    listaDetalhe: selectedList?.nome || 'Detalhe da lista',
    armazenamento: 'Armazenamento',
    locais: 'Locais de armazenamento',
    pubchem: 'Pesquisa PubChem',
    traducao: 'Tradução',
    admin: 'Centro de dados químicos',
    perfil: 'Perfil',
  }

  const headers = useMemo(() => ({
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }), [token])

  const request = useCallback(async (path, options = {}) => {
    let response

    try {
      response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
          ...headers,
          ...(options.body && !(options.body instanceof FormData)
            ? { 'Content-Type': 'application/json' }
            : {}),
          ...(options.headers || {}),
        },
      })
    } catch {
      throw new Error(
        `Não foi possível contactar o servidor ChemSafe (${API}). Confirma se o backend está ligado.`,
      )
    }

    const contentType = response.headers.get('content-type') || ''
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => ({}))
      : await response.text().catch(() => '')

    if (!response.ok) {
      const message =
        data?.mensagem ||
        data?.message ||
        (typeof data === 'string' ? data : '') ||
        `Erro HTTP ${response.status}`

      throw new Error(message)
    }

    return data
  }, [headers])

  function flash(message) {
    setNotice(message)
    setError('')
  }

  function fail(err) {
    setError(err?.message || 'Ocorreu um erro inesperado.')
    setNotice('')
  }

  function clearMessages() {
    setError('')
    setNotice('')
  }

  async function loadProducts() {
    const data = await request('/produtos')
    setProducts(getArray(data, 'produtos'))
  }

  async function loadLists() {
    const data = await request('/listas')
    setLists(getArray(data, 'listas'))
  }

  async function loadLocations() {
    const data = await request('/locais')
    setLocations(getArray(data, 'locais'))
  }

  async function loadStorage() {
    const data = await request('/armazenamento')
    setStorage(getArray(data, 'armazenamentos', 'armazenamento'))
  }

  async function loadStorageReferences() {
    const data = await request('/referencias-armazenamento')
    setStorageReferences(getArray(data, 'referencias'))
  }

  async function loadIncompatibilities() {
    const data = await request('/incompatibilidades')
    setIncompatibilities(getArray(data, 'incompatibilidades'))
  }

  async function loadCandidates() {
    const data = await request('/pubchem/candidatos')
    setCandidates(getArray(data, 'candidatos'))
  }

  async function refreshApp() {
    if (!token) return

    setLoading(true)
    clearMessages()

    try {
      const profile = await request('/auth/perfil')
      const account = profile.utilizador || profile.conta || profile
      setUser(account)

      const results = await Promise.allSettled([
        loadProducts(),
        loadLists(),
        loadLocations(),
        loadStorage(),
        loadStorageReferences(),
        loadIncompatibilities(),
      ])

      const failed = results.filter(result => result.status === 'rejected')

      if (failed.length) {
        console.warn('Algumas secções não foram atualizadas:', failed)
        flash('Sessão iniciada. Algumas secções não conseguiram atualizar os dados.')
      }
    } catch (err) {
      if (/401|token|autentica/i.test(err.message)) {
        localStorage.removeItem('chemsafe-token')
        setToken('')
        setUser(null)
      }

      fail(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    localStorage.setItem('chemsafe-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('chemsafe-lang', lang)
  }, [lang])

  useEffect(() => {
    if (token) refreshApp()
    // A atualização é intencionalmente desencadeada pela alteração do token.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    if (token && isAdmin && page === 'admin' && adminTab === 'pubchem') {
      loadCandidates().catch(fail)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAdmin, page, adminTab])

  async function submitAuth(event) {
    event.preventDefault()
    setLoading(true)
    clearMessages()

    try {
      const endpoint = authMode === 'login'
        ? '/auth/login'
        : '/auth/registar'

      const payload = authMode === 'login'
        ? {
            email: auth.email.trim(),
            password: auth.password,
          }
        : {
            email: auth.email.trim(),
            password: auth.password,
            nome_utilizador: auth.nome_utilizador.trim(),
            idioma: auth.idioma,
          }

      const data = await request(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      const newToken = data.token || data.accessToken

      if (!newToken) {
        throw new Error('O servidor não devolveu um token de autenticação.')
      }

      localStorage.setItem('chemsafe-token', newToken)
      setToken(newToken)
      setUser(data.utilizador || data.conta || null)
      setPage('inicio')
      setAuth(EMPTY_AUTH)
      flash(authMode === 'login'
        ? 'Sessão iniciada com sucesso.'
        : 'Conta criada com sucesso.')
    } catch (err) {
      fail(err)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('chemsafe-token')
    setToken('')
    setUser(null)
    setProducts([])
    setLists([])
    setLocations([])
    setStorage([])
    setStorageReferences([])
    setIncompatibilities([])
    setSelectedProduct(null)
    setSelectedList(null)
    setPage('inicio')
    clearMessages()
  }

  function navigate(nextPage) {
    setPage(nextPage)
    clearMessages()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function openProduct(product) {
    setSelectedProduct(product)
    setPage('detalhe')
    setLoading(true)
    clearMessages()
    setHazards([])
    setSafetySheets([])
    setProductNist(null)

    try {
      const [hazardData, sheetData, incompatData] = await Promise.all([
        request(`/produtos/${product.produto_ID}/perigos`),
        request(`/fichas-seguranca/produto/${product.produto_ID}`),
        request('/incompatibilidades'),
      ])

      setHazards(getArray(hazardData, 'perigos'))
      setSafetySheets(getArray(sheetData, 'fichas'))

      const allIncompatibilities = getArray(incompatData, 'incompatibilidades')
      const related = allIncompatibilities.filter(item =>
        Number(item.produto_A_ID) === Number(product.produto_ID) ||
        Number(item.produto_B_ID) === Number(product.produto_ID) ||
        item.produto_A === product.nome_comum ||
        item.produto_B === product.nome_comum,
      )

      setIncompatibilities(related)

      try {
        const nistData = await request(`/nist/produto/${product.produto_ID}`)
        setProductNist(nistData.produto || nistData)
      } catch {
        // A associação NIST é opcional para cada produto.
      }
    } catch (err) {
      fail(err)
    } finally {
      setLoading(false)
    }
  }

  async function openPdf(sheet) {
    const tab = window.open('', '_blank')

    try {
      const response = await fetch(
        `${API}/fichas-seguranca/${sheet.ficha_ID}/pdf`,
        { headers },
      )

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.mensagem || `Não foi possível abrir o PDF (${response.status}).`)
      }

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)

      if (tab) tab.location.href = url
      else window.open(url, '_blank')

      window.setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch (err) {
      if (tab) tab.close()
      fail(err)
    }
  }

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-PT')

    if (!term) return products

    return products.filter(product => [
      product.nome_comum,
      product.nome_IUPAC,
      product.CAS,
      product.formula_quimica,
      product.pubchem_ID,
    ].some(value => String(value || '').toLocaleLowerCase('pt-PT').includes(term)))
  }, [products, query])

  async function createList(event) {
    event.preventDefault()

    try {
      await request('/listas', {
        method: 'POST',
        body: JSON.stringify(listForm),
      })

      setListForm({ nome: '', descricao: '', cor: '#38a968' })
      await loadLists()
      flash('Lista criada com sucesso.')
    } catch (err) {
      fail(err)
    }
  }

  async function openList(list) {
    setSelectedList(list)
    setPage('listaDetalhe')

    try {
      const data = await request(`/listas/${list.lista_ID}`)
      setListProducts(getArray(data, 'produtos', 'listaProdutos'))
    } catch (err) {
      setListProducts([])
      fail(err)
    }
  }

  async function addToList(listId, productId) {
    try {
      await request(`/listas/${listId}/produtos`, {
        method: 'POST',
        body: JSON.stringify({ produto_ID: Number(productId) }),
      })

      await loadLists()
      if (selectedList?.lista_ID === listId) await openList(selectedList)
      flash('Produto adicionado à lista.')
    } catch (err) {
      fail(err)
    }
  }

  async function removeFromList(listId, productId) {
    try {
      await request(`/listas/${listId}/produtos/${productId}`, {
        method: 'DELETE',
      })

      await loadLists()
      if (selectedList?.lista_ID === listId) await openList(selectedList)
      flash('Produto removido da lista.')
    } catch (err) {
      fail(err)
    }
  }

  async function deleteList(list) {
    if (!window.confirm(`Queres eliminar a lista "${list.nome}"?`)) return

    try {
      await request(`/listas/${list.lista_ID}`, { method: 'DELETE' })
      await loadLists()
      if (selectedList?.lista_ID === list.lista_ID) {
        setSelectedList(null)
        setPage('listas')
      }
      flash('Lista eliminada.')
    } catch (err) {
      fail(err)
    }
  }

  async function searchPubChem(event) {
    event.preventDefault()
    setBusyAction('pubchem-search')
    clearMessages()
    setPubchemResults([])

    try {
      const data = await request(
        `/pubchem/pesquisar?termo=${encodeURIComponent(pubchemTerm.trim())}`,
      )

      setPubchemResults(getArray(data, 'resultados'))
      flash(`${data.total_encontrado ?? getArray(data, 'resultados').length} resultado(s) encontrado(s) no PubChem.`)
    } catch (err) {
      fail(err)
    } finally {
      setBusyAction('')
    }
  }

  async function submitPubChem(compound) {
    try {
      await request('/pubchem/importar', {
        method: 'POST',
        body: JSON.stringify(compound),
      })

      flash('Composto enviado para a lista de candidatos. A aprovação final cabe ao administrador.')
    } catch (err) {
      fail(err)
    }
  }

  async function saveCandidate(candidate) {
    const edit = candidateEdits[candidate.candidato_ID] || candidate

    try {
      await request(`/pubchem/candidatos/${candidate.candidato_ID}`, {
        method: 'PUT',
        body: JSON.stringify({
          nome_comum: edit.nome_comum,
          nome_IUPAC: edit.nome_IUPAC,
          CAS: edit.CAS,
          formula_quimica: edit.formula_quimica,
          massa_molar: edit.massa_molar,
          massa_volumica: edit.massa_volumica,
          estado_fisico: edit.estado_fisico,
        }),
      })

      await loadCandidates()
      flash('Dados do candidato atualizados.')
    } catch (err) {
      fail(err)
    }
  }

  async function approveCandidate(candidate) {
    if (!window.confirm(`Aprovar "${candidate.nome_comum}" e adicionar ao catálogo?`)) return

    try {
      await request(`/pubchem/candidatos/${candidate.candidato_ID}/aprovar`, {
        method: 'POST',
        body: '{}',
      })

      await Promise.all([loadCandidates(), loadProducts()])
      flash('Candidato aprovado e integrado no catálogo.')
    } catch (err) {
      fail(err)
    }
  }

  async function rejectCandidate(candidate) {
    const reason = rejectReasons[candidate.candidato_ID] || ''

    if (!reason.trim()) {
      fail(new Error('Indica o motivo da rejeição.'))
      return
    }

    try {
      await request(`/pubchem/candidatos/${candidate.candidato_ID}/rejeitar`, {
        method: 'POST',
        body: JSON.stringify({ motivo_rejeicao: reason.trim() }),
      })

      await loadCandidates()
      flash('Candidato rejeitado.')
    } catch (err) {
      fail(err)
    }
  }

  async function runImport(path, label) {
    if (!isAdmin) {
      fail(new Error('Esta operação está reservada ao administrador.'))
      return
    }

    if (!window.confirm(`Confirmas a execução da importação "${label}"?`)) return

    setBusyAction(path)
    clearMessages()

    try {
      const data = await request(path, {
        method: 'POST',
        body: '{}',
      })

      const message = data.mensagem || data.message || `Importação "${label}" concluída.`
      flash(message)

      await Promise.all([
        loadProducts(),
        loadIncompatibilities(),
      ])
    } catch (err) {
      fail(err)
    } finally {
      setBusyAction('')
    }
  }

  async function searchNist(event) {
    event.preventDefault()
    setBusyAction('nist-search')
    setNistResult(null)
    clearMessages()

    try {
      const data = await request(`/nist/pesquisar?termo=${encodeURIComponent(nistTerm.trim())}`)
      setNistResult(data.resultado || data)
      flash('Resultado encontrado no NIST Chemistry WebBook.')
    } catch (err) {
      fail(err)
    } finally {
      setBusyAction('')
    }
  }

  async function importNist() {
    if (!isAdmin) return fail(new Error('Apenas o administrador pode importar dados NIST.'))
    if (!nistResult?.identificador_NIST) return fail(new Error('Pesquisa primeiro um composto no NIST.'))
    if (!nistProductId) return fail(new Error('Seleciona o produto ChemSafe ao qual associar os dados.'))

    try {
      setBusyAction('nist-import')
      await request('/nist/importar', {
        method: 'POST',
        body: JSON.stringify({
          produto_ID: Number(nistProductId),
          identificador_NIST: nistResult.identificador_NIST,
        }),
      })

      flash('Dados NIST importados e associados ao produto selecionado.')
      setNistResult(null)
      setNistProductId('')
    } catch (err) {
      fail(err)
    } finally {
      setBusyAction('')
    }
  }

  async function translateText(event) {
    event.preventDefault()

    try {
      setBusyAction('translate')
      const data = await request('/deepl/traduzir', {
        method: 'POST',
        body: JSON.stringify(translation),
      })

      setTranslationResult(data)
      flash('Tradução concluída.')
    } catch (err) {
      fail(err)
    } finally {
      setBusyAction('')
    }
  }

  async function saveProfile(event) {
    event.preventDefault()

    try {
      await request('/auth/perfil', {
        method: 'PUT',
        body: JSON.stringify({
          nome_utilizador: user?.nome_utilizador,
          idioma: lang,
        }),
      })

      flash('Perfil atualizado.')
    } catch (err) {
      fail(err)
    }
  }

  function changePage(nextPage) {
    if (nextPage === 'admin' && !isAdmin) {
      fail(new Error('Não tens permissões para aceder à administração.'))
      return
    }

    navigate(nextPage)
  }

  if (!token) {
    return (
      <main className="auth-shell">
        <section className="auth-visual">
          <div className="auth-brand">
            <span className="brand-symbol">⚗</span>
            <span>Chem<span>Safe</span></span>
          </div>

          <div className="auth-copy">
            <span className="eyebrow">GESTÃO DE SEGURANÇA QUÍMICA</span>
            <h1>Conhecimento químico.<br /><em>Armazenamento seguro.</em></h1>
            <p>
              Consulta compostos, acompanha perigos e incompatibilidades
              e organiza a segurança química do teu laboratório.
            </p>
          </div>

          <div className="auth-footer">
            CHEMSAFE <span>·</span> Plataforma de gestão química
          </div>
        </section>

        <section className="auth-panel">
          <div className="auth-language">
            <label htmlFor="auth-language">Idioma</label>
            <select
              id="auth-language"
              value={lang}
              onChange={event => setLang(event.target.value)}
            >
              <option value="pt">Português</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          <form className="auth-form" onSubmit={submitAuth}>
            <span className="eyebrow">
              {authMode === 'login' ? 'BEM-VINDO DE VOLTA' : 'CRIAR CONTA'}
            </span>

            <h2>{authMode === 'login' ? 'Iniciar sessão' : 'Criar conta'}</h2>
            <p>
              {authMode === 'login'
                ? 'Introduz as tuas credenciais para aceder ao ChemSafe.'
                : 'Cria uma conta para começares a utilizar a plataforma.'}
            </p>

            {authMode === 'register' && (
              <Field
                label="Nome de utilizador"
                value={auth.nome_utilizador}
                onChange={event => setAuth({ ...auth, nome_utilizador: event.target.value })}
                autoComplete="username"
                required
              />
            )}

            <Field
              label="Email"
              type="email"
              value={auth.email}
              onChange={event => setAuth({ ...auth, email: event.target.value })}
              autoComplete="email"
              required
            />

            <Field
              label="Palavra-passe"
              type="password"
              value={auth.password}
              onChange={event => setAuth({ ...auth, password: event.target.value })}
              autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
              required
            />

            {authMode === 'register' && (
              <SelectField
                label="Idioma preferido"
                value={auth.idioma}
                onChange={event => setAuth({ ...auth, idioma: event.target.value })}
              >
                <option value="pt">Português</option>
                <option value="en">English</option>
                <option value="es">Español</option>
              </SelectField>
            )}

            {error && <div className="message message-error">{error}</div>}

            <button className="button button-primary button-wide" disabled={loading}>
              {loading ? 'A processar...' : authMode === 'login' ? 'Entrar no ChemSafe' : 'Criar conta'}
            </button>

            <button
              type="button"
              className="link-button"
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'register' : 'login')
                clearMessages()
              }}
            >
              {authMode === 'login'
                ? 'Ainda não tens conta? Regista-te'
                : 'Já tens conta? Inicia sessão'}
            </button>
          </form>

          <p className="auth-note">Acesso reservado a utilizadores registados.</p>
        </section>
      </main>
    )
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-symbol">⚗</span>
          <span>Chem<span>Safe</span></span>
        </div>

        <div className="sidebar-scroll">
          <p className="nav-caption">ESPAÇO DE TRABALHO</p>
          <nav className="side-nav">
            {NAVIGATION.filter(item => !item.admin || isAdmin)
              .filter(item => item.group !== 'admin' || isAdmin)
              .map(item => (
                <button
                  key={item.id}
                  className={`nav-item ${page === item.id || (page === 'detalhe' && item.id === 'catalogo') || (page === 'listaDetalhe' && item.id === 'listas') ? 'active' : ''}`}
                  onClick={() => changePage(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.id === 'admin' && <span className="nav-admin-dot" />}
                </button>
              ))}
          </nav>
        </div>

        <div className="sidebar-account">
          <div className="account-avatar">
            {(user?.nome_utilizador || user?.email || 'C').slice(0, 1).toUpperCase()}
          </div>
          <div className="account-info">
            <strong>{user?.nome_utilizador || 'Utilizador ChemSafe'}</strong>
            <small>{isAdmin ? 'Administrador' : 'Utilizador'}</small>
          </div>
          <button className="logout-button" onClick={logout} title="Terminar sessão">↗</button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <span className="top-kicker">CHEMSAFE / {pageNames[page] || 'ÁREA DE TRABALHO'}</span>
            <h1>{pageNames[page] || 'ChemSafe'}</h1>
          </div>

          <div className="topbar-actions">
            <span className={`role-indicator ${isAdmin ? 'role-admin' : ''}`}>
              <span /> {isAdmin ? 'Administrador' : 'Utilizador'}
            </span>

            <button
              className="icon-button"
              onClick={refreshApp}
              title="Atualizar dados"
              aria-label="Atualizar dados"
            >
              ↻
            </button>

            <select
              className="top-select"
              value={lang}
              onChange={event => setLang(event.target.value)}
              aria-label="Idioma"
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>

            <button
              className="icon-button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Alternar tema"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? '☼' : '☾'}
            </button>
          </div>
        </header>

        {(error || notice) && (
          <div className={`message global-message ${error ? 'message-error' : 'message-success'}`}>
            <span>{error || notice}</span>
            <button onClick={clearMessages} aria-label="Fechar mensagem">×</button>
          </div>
        )}

        {loading && <div className="loading-track"><span /></div>}

        {page === 'inicio' && (
          <section className="page-content">
            <div className="welcome-panel">
              <div>
                <span className="eyebrow">ÁREA DE TRABALHO</span>
                <h2>Bem-vindo{user?.nome_utilizador ? `, ${user.nome_utilizador}` : ' ao ChemSafe'}.</h2>
                <p>
                  A informação química do teu laboratório, organizada num único espaço.
                  Consulta compostos, perigos, armazenamento e documentação de segurança.
                </p>
                <button className="button button-primary" onClick={() => navigate('catalogo')}>
                  Explorar catálogo <span>→</span>
                </button>
              </div>
              <div className="welcome-art" aria-hidden="true">⚗</div>
            </div>

            <div className="stats-grid">
              <article className="stat-card">
                <span className="stat-icon">⚗</span>
                <small>Produtos químicos</small>
                <strong>{products.length}</strong>
                <span className="stat-foot">Registados no catálogo</span>
              </article>
              <article className="stat-card">
                <span className="stat-icon">▤</span>
                <small>Listas pessoais</small>
                <strong>{lists.length}</strong>
                <span className="stat-foot">Coleções criadas</span>
              </article>
              <article className="stat-card">
                <span className="stat-icon">⌖</span>
                <small>Locais</small>
                <strong>{locations.length}</strong>
                <span className="stat-foot">Locais de armazenamento</span>
              </article>
              <article className="stat-card">
                <span className="stat-icon">▦</span>
                <small>Registos de armazenamento</small>
                <strong>{storage.length}</strong>
                <span className="stat-foot">Produtos localizados</span>
              </article>
            </div>

            <PageTitle
              title="Acesso rápido"
              description="Vai diretamente para as áreas mais utilizadas."
            />

            <div className="shortcut-grid">
              {[
                ['catalogo', '⚗', 'Catálogo químico', 'Consultar compostos e propriedades'],
                ['armazenamento', '▦', 'Armazenamento', 'Ver produtos e respetivos locais'],
                ['listas', '▤', 'As minhas listas', 'Organizar coleções de produtos'],
                ['pubchem', '⌕', 'Pesquisa PubChem', 'Procurar novos compostos'],
              ].map(([id, icon, title, description]) => (
                <button className="shortcut-card" key={id} onClick={() => navigate(id)}>
                  <span>{icon}</span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                  <b>Explorar →</b>
                </button>
              ))}
            </div>

            {isAdmin && (
              <div className="admin-home-card">
                <div>
                  <Status variant="success">Área administrativa</Status>
                  <h3>Centro de dados químicos</h3>
                  <p>Executa importações externas e gere a aprovação de dados recebidos do PubChem.</p>
                </div>
                <button className="button button-secondary" onClick={() => navigate('admin')}>
                  Abrir administração →
                </button>
              </div>
            )}
          </section>
        )}

        {page === 'catalogo' && (
          <section className="page-content">
            <PageTitle
              title="Catálogo químico"
              description="Pesquisa e consulta os compostos registados na base de dados ChemSafe."
              action={<Status>{filteredProducts.length} produtos</Status>}
            />

            <div className="toolbar">
              <div className="search-control">
                <span>⌕</span>
                <input
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Pesquisar por nome, CAS, fórmula ou PubChem ID..."
                />
                {query && <button onClick={() => setQuery('')}>Limpar</button>}
              </div>
              <button className="button button-secondary" onClick={loadProducts}>↻ Atualizar</button>
            </div>

            <div className="product-grid">
              {filteredProducts.map(product => (
                <article className="product-card" key={product.produto_ID}>
                  <div className="product-card-head">
                    <span className="molecule-badge">⚗</span>
                    <Status variant={product.ativo === 0 ? 'neutral' : 'success'}>
                      {product.ativo === 0 ? 'Inativo' : 'Ativo'}
                    </Status>
                  </div>

                  <h3>{product.nome_comum}</h3>
                  <p className="product-iupac">{display(product.nome_IUPAC, 'Nome IUPAC não indicado')}</p>

                  <div className="product-facts">
                    <div><small>CAS</small><strong>{display(product.CAS)}</strong></div>
                    <div><small>FÓRMULA</small><strong>{display(product.formula_quimica)}</strong></div>
                    <div><small>MASSA MOLAR</small><strong>{product.massa_molar ? `${product.massa_molar} g/mol` : '—'}</strong></div>
                    <div><small>ESTADO FÍSICO</small><strong>{display(product.estado_fisico)}</strong></div>
                  </div>

                  <button className="button button-outline button-wide" onClick={() => openProduct(product)}>
                    Consultar ficha <span>→</span>
                  </button>
                </article>
              ))}
            </div>

            {!filteredProducts.length && (
              <EmptyState
                title={products.length ? 'Não foram encontrados resultados' : 'O catálogo ainda não tem produtos'}
                description={products.length ? 'Experimenta pesquisar por outro nome, CAS ou fórmula.' : 'Os produtos importados e aprovados serão apresentados aqui.'}
              />
            )}
          </section>
        )}

        {page === 'detalhe' && selectedProduct && (
          <section className="page-content">
            <button className="back-button" onClick={() => navigate('catalogo')}>← Voltar ao catálogo</button>

            <div className="compound-hero">
              <span className="molecule-badge molecule-large">⚗</span>
              <div>
                <span className="eyebrow">FICHA DO COMPOSTO</span>
                <h2>{selectedProduct.nome_comum}</h2>
                <p>{display(selectedProduct.nome_IUPAC, 'Nome IUPAC não indicado')}</p>
                <div className="tag-row">
                  <span>CAS {display(selectedProduct.CAS)}</span>
                  <span>PubChem CID {display(selectedProduct.pubchem_ID)}</span>
                </div>
              </div>
            </div>

            <PageTitle title="Propriedades físico-químicas" />
            <div className="properties-grid">
              <div><small>FÓRMULA QUÍMICA</small><strong>{display(selectedProduct.formula_quimica)}</strong></div>
              <div><small>MASSA MOLAR</small><strong>{selectedProduct.massa_molar ? `${selectedProduct.massa_molar} g/mol` : '—'}</strong></div>
              <div><small>MASSA VOLÚMICA</small><strong>{selectedProduct.massa_volumica ? `${selectedProduct.massa_volumica} g/cm³` : '—'}</strong></div>
              <div><small>ESTADO FÍSICO</small><strong>{display(selectedProduct.estado_fisico)}</strong></div>
            </div>

            <div className="content-columns">
              <section className="panel">
                <PageTitle title="Classificações de perigo" />
                {hazards.length ? hazards.map((hazard, index) => (
                  <div className="data-row" key={hazard.produtoPerigo_ID || index}>
                    <div>
                      <strong>{display(hazard.classe_perigo || hazard.codigo_perigo, 'Perigo químico')}</strong>
                      <small>{display(hazard.categoria_perigo || hazard.descricao, '')}</small>
                    </div>
                    <Status>{display(hazard.fonte || hazard.tipo_classificacao)}</Status>
                  </div>
                )) : <EmptyState title="Sem classificações registadas" description="Ainda não existem perigos associados a este produto." />}
              </section>

              <section className="panel">
                <PageTitle title="Incompatibilidades" />
                {incompatibilities.length ? incompatibilities.map((item, index) => (
                  <div className="data-row data-warning" key={item.incompatibilidade_ID || index}>
                    <div>
                      <strong>{display(item.produto_A)} ↔ {display(item.produto_B)}</strong>
                      <small>{display(item.motivo, 'Consultar informação de incompatibilidade.')}</small>
                    </div>
                    <Status variant="warning">Atenção</Status>
                  </div>
                )) : <EmptyState title="Sem incompatibilidades registadas" />}
              </section>
            </div>

            <section className="panel">
              <PageTitle title="Fichas de Dados de Segurança" description="Documentos associados ao produto." />
              {safetySheets.length ? (
                <div className="sds-list">
                  {safetySheets.map(sheet => (
                    <div className="sds-item" key={sheet.ficha_ID}>
                      <span className="pdf-badge">PDF</span>
                      <div className="sds-description">
                        <strong>{display(sheet.titulo || sheet.nome_ficheiro, 'Ficha de Segurança')}</strong>
                        <small>{display(sheet.fabricante)} · Revisão: {formatDate(sheet.data_revisao)}</small>
                      </div>
                      <button className="button button-outline" onClick={() => openPdf(sheet)}>Abrir documento ↗</button>
                    </div>
                  ))}
                </div>
              ) : <EmptyState title="Sem FDS associada" description="Ainda não existe uma ficha de segurança registada para este produto." />}
            </section>

            {productNist && (
              <section className="panel">
                <PageTitle title="Dados NIST" description="Informação físico-química associada ao NIST Chemistry WebBook." />
                <div className="properties-grid">
                  <div><small>IDENTIFICADOR NIST</small><strong>{display(productNist.identificador_NIST)}</strong></div>
                  <div><small>NOME NIST</small><strong>{display(productNist.nome_NIST)}</strong></div>
                  <div><small>FÓRMULA NIST</small><strong>{display(productNist.formula_NIST)}</strong></div>
                  <div><small>MASSA MOLAR</small><strong>{productNist.massa_molar_NIST ? `${productNist.massa_molar_NIST} g/mol` : '—'}</strong></div>
                </div>
              </section>
            )}
          </section>
        )}

        {page === 'listas' && (
          <section className="page-content">
            <PageTitle title="As minhas listas" description="Cria coleções pessoais e organiza os produtos químicos que consultas." />

            <form className="panel form-panel" onSubmit={createList}>
              <h3>Criar nova lista</h3>
              <div className="form-grid form-grid-list">
                <Field label="Nome da lista" value={listForm.nome} onChange={event => setListForm({ ...listForm, nome: event.target.value })} required maxLength={150} placeholder="Ex.: Produtos do meu laboratório" />
                <Field label="Descrição" value={listForm.descricao} onChange={event => setListForm({ ...listForm, descricao: event.target.value })} placeholder="Descrição opcional" />
                <Field label="Cor da lista" type="color" value={listForm.cor} onChange={event => setListForm({ ...listForm, cor: event.target.value })} />
              </div>
              <button className="button button-primary">Criar lista</button>
            </form>

            <div className="list-grid">
              {lists.map(list => (
                <article className="list-card" key={list.lista_ID}>
                  <div className="list-card-top">
                    <span className="list-color" style={{ background: list.cor || '#38a968' }} />
                    <button className="icon-button icon-danger" onClick={() => deleteList(list)} title="Eliminar lista">×</button>
                  </div>
                  <h3>{list.nome}</h3>
                  <p>{display(list.descricao, 'Sem descrição.')}</p>
                  <div className="list-card-footer">
                    <small>{list.total_produtos ?? 0} produtos</small>
                    <button className="button button-outline" onClick={() => openList(list)}>Abrir lista →</button>
                  </div>
                </article>
              ))}
            </div>

            {!lists.length && <EmptyState title="Ainda não criaste listas" description="Cria uma lista para reunir os produtos que pretendes acompanhar." />}
          </section>
        )}

        {page === 'listaDetalhe' && selectedList && (
          <section className="page-content">
            <button className="back-button" onClick={() => navigate('listas')}>← Voltar às listas</button>
            <PageTitle title={selectedList.nome} description={display(selectedList.descricao, 'Produtos guardados nesta lista.')} />

            <div className="panel">
              <div className="inline-add">
                <SelectField label="Adicionar produto" value="" onChange={event => {
                  if (event.target.value) addToList(selectedList.lista_ID, event.target.value)
                }}>
                  <option value="">Selecionar produto...</option>
                  {products.map(product => <option key={product.produto_ID} value={product.produto_ID}>{product.nome_comum}</option>)}
                </SelectField>
              </div>

              {listProducts.length ? (
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Produto</th><th>CAS</th><th>Fórmula</th><th>Ação</th></tr></thead>
                    <tbody>
                      {listProducts.map((item, index) => {
                        const product = item.produto || item
                        const productId = item.produto_ID || product.produto_ID
                        return (
                          <tr key={productId || index}>
                            <td><strong>{display(product.nome_comum)}</strong></td>
                            <td>{display(product.CAS)}</td>
                            <td>{display(product.formula_quimica)}</td>
                            <td><button className="text-danger" onClick={() => removeFromList(selectedList.lista_ID, productId)}>Remover</button></td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              ) : <EmptyState title="Esta lista está vazia" description="Adiciona produtos através do seletor acima." />}
            </div>
          </section>
        )}

        {page === 'armazenamento' && (
          <section className="page-content">
            <PageTitle title="Armazenamento" description="Consulta a localização e as quantidades dos produtos químicos registados." action={<Status>{storage.length} registos</Status>} />

            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Produto</th><th>CAS</th><th>Local</th><th>Quantidade</th><th>Validade</th></tr>
                </thead>
                <tbody>
                  {storage.map((item, index) => (
                    <tr key={item.armazenamento_ID || index}>
                      <td><strong>{display(item.nome_comum || item.produto_nome)}</strong></td>
                      <td>{display(item.CAS)}</td>
                      <td>{display(item.nome_local || item.local_nome)}</td>
                      <td>{display(item.quantidade)} {display(item.unidade, '')}</td>
                      <td>{formatDate(item.data_validade)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!storage.length && <EmptyState title="Sem registos de armazenamento" description="Os registos de armazenamento aparecerão aqui quando forem associados a produtos e locais." />}

            {storageReferences.length > 0 && (
              <section className="panel references-panel">
                <PageTitle title="Referências técnicas de armazenamento" description="Orientações e recomendações associadas aos locais." />
                <div className="reference-grid">
                  {storageReferences.map((reference, index) => (
                    <article className="reference-card" key={reference.referencia_ID || index}>
                      <Status>{display(reference.entidade, 'Referência')}</Status>
                      <h3>{display(reference.titulo)}</h3>
                      <p>{display(reference.recomendacao, 'Sem recomendação adicional.')}</p>
                      <small>{display(reference.secao)}</small>
                      {reference.url && <a href={reference.url} target="_blank" rel="noreferrer">Consultar fonte ↗</a>}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </section>
        )}

        {page === 'locais' && (
          <section className="page-content">
            <PageTitle title="Locais de armazenamento" description="Consulta a estrutura física, capacidade e condições dos locais registados." action={<Status>{locations.length} locais</Status>} />

            <div className="location-grid">
              {locations.map(location => (
                <article className="location-card" key={location.local_ID}>
                  <div className="location-card-top">
                    <span className="location-icon">⌖</span>
                    <Status>{display(location.tipo_local, 'Local')}</Status>
                  </div>
                  <h3>{location.nome}</h3>
                  <p>{display(location.descricao, 'Sem descrição.')}</p>
                  <div className="location-details">
                    <div><small>CAPACIDADE</small><strong>{display(location.capacidade_maxima)}</strong></div>
                    <div><small>TEMPERATURA MÍN.</small><strong>{location.temperatura_min == null ? '—' : `${location.temperatura_min} °C`}</strong></div>
                    <div><small>TEMPERATURA MÁX.</small><strong>{location.temperatura_max == null ? '—' : `${location.temperatura_max} °C`}</strong></div>
                  </div>
                  {location.nome_pai && <small className="location-parent">Local superior: {location.nome_pai}</small>}
                </article>
              ))}
            </div>

            {!locations.length && <EmptyState title="Sem locais registados" description="Os locais definidos na base de dados serão apresentados aqui." />}
          </section>
        )}

        {page === 'pubchem' && (
          <section className="page-content">
            <PageTitle title="Pesquisa PubChem" description="Consulta a fonte externa PubChem e envia novos compostos para validação no ChemSafe." />

            <form className="panel search-panel" onSubmit={searchPubChem}>
              <label className="field">
                <span>Nome do composto ou número CAS</span>
                <input value={pubchemTerm} onChange={event => setPubchemTerm(event.target.value)} placeholder="Ex.: Ethanol ou 64-17-5" required />
              </label>
              <button className="button button-primary" disabled={busyAction === 'pubchem-search'}>
                {busyAction === 'pubchem-search' ? 'A pesquisar...' : 'Pesquisar no PubChem →'}
              </button>
            </form>

            <div className="product-grid">
              {pubchemResults.map((compound, index) => (
                <article className="product-card" key={compound.pubchem_CID || index}>
                  <div className="product-card-head">
                    <span className="molecule-badge">⚗</span>
                    <Status variant="info">PubChem</Status>
                  </div>
                  <h3>{compound.nome_comum}</h3>
                  <p className="product-iupac">{display(compound.nome_IUPAC, 'Nome IUPAC não indicado')}</p>
                  <div className="product-facts">
                    <div><small>CAS</small><strong>{display(compound.CAS)}</strong></div>
                    <div><small>FÓRMULA</small><strong>{display(compound.formula_quimica)}</strong></div>
                    <div><small>MASSA MOLAR</small><strong>{compound.massa_molar ? `${compound.massa_molar} g/mol` : '—'}</strong></div>
                    <div><small>PUBCHEM CID</small><strong>{display(compound.pubchem_CID)}</strong></div>
                  </div>
                  <button className="button button-primary button-wide" onClick={() => submitPubChem(compound)}>
                    Enviar para validação
                  </button>
                </article>
              ))}
            </div>

            {!pubchemResults.length && <EmptyState title="Pesquisa compostos no PubChem" description="Os resultados serão apresentados aqui. A submissão não os adiciona diretamente ao catálogo: ficam pendentes de validação." />}
          </section>
        )}

        {page === 'admin' && isAdmin && (
          <section className="page-content">
            <PageTitle
              eyebrow="ACESSO RESTRITO · ADMINISTRADOR"
              title="Centro de dados químicos"
              description="Executa importações externas, valida dados e acompanha a integração de informação química."
            />

            <div className="admin-intro">
              <div className="admin-intro-icon">⚙</div>
              <div>
                <strong>Operações administrativas</strong>
                <p>As importações só são iniciadas quando selecionas uma operação. Os ficheiros locais são lidos pelo backend, não pelo navegador.</p>
              </div>
            </div>

            <div className="admin-tabs" role="tablist" aria-label="Áreas administrativas">
              <button className={adminTab === 'fontes' ? 'active' : ''} onClick={() => setAdminTab('fontes')}>Importações</button>
              <button className={adminTab === 'pubchem' ? 'active' : ''} onClick={() => setAdminTab('pubchem')}>Aprovação PubChem <span>{candidates.filter(item => item.estado === 'pendente').length}</span></button>
              <button className={adminTab === 'nist' ? 'active' : ''} onClick={() => setAdminTab('nist')}>NIST</button>
            </div>

            {adminTab === 'fontes' && (
              <>
                <PageTitle title="Fontes com ficheiros locais" description="Executa os importadores associados aos ficheiros já colocados no projeto ChemSafe." />

                <div className="import-grid">
                  {ECHA_IMPORTS.map(source => (
                    <article className="import-card" key={source.path}>
                      <div className="import-card-top">
                        <Status variant="info">{source.tag}</Status>
                        <span className="source-symbol">↥</span>
                      </div>
                      <h3>{source.title}</h3>
                      <p>{source.description}</p>
                      <div className="source-location">
                        <small>EXECUÇÃO</small>
                        <strong>Backend ChemSafe · ficheiro local</strong>
                      </div>
                      <button
                        className="button button-primary button-wide"
                        disabled={busyAction === source.path}
                        onClick={() => runImport(source.path, source.title)}
                      >
                        {busyAction === source.path ? 'A importar...' : 'Executar importação'}
                      </button>
                    </article>
                  ))}

                  <article className="import-card">
                    <div className="import-card-top">
                      <Status variant="info">CAMEO</Status>
                      <span className="source-symbol">⇄</span>
                    </div>
                    <h3>Incompatibilidades químicas</h3>
                    <p>Importa as relações de compatibilidade e incompatibilidade do ficheiro CAMEO configurado no backend.</p>
                    <div className="source-location">
                      <small>EXECUÇÃO</small>
                      <strong>Backend ChemSafe · ficheiro CSV</strong>
                    </div>
                    <button
                      className="button button-primary button-wide"
                      disabled={busyAction === '/cameo/importar'}
                      onClick={() => runImport('/cameo/importar', 'CAMEO — incompatibilidades')}
                    >
                      {busyAction === '/cameo/importar' ? 'A importar...' : 'Executar importação'}
                    </button>
                  </article>
                </div>

                <div className="admin-note">
                  <strong>Antes de executar</strong>
                  <p>Confirma que os ficheiros de origem estão nas pastas configuradas no backend. A aplicação não envia os ficheiros do VS Code para o servidor: pede ao backend para executar os importadores que já estão configurados.</p>
                </div>
              </>
            )}

            {adminTab === 'pubchem' && (
              <>
                <PageTitle
                  title="Candidatos PubChem"
                  description="Revê, corrige, aprova ou rejeita compostos submetidos para integração no catálogo."
                  action={<button className="button button-outline" onClick={() => loadCandidates()}>↻ Atualizar</button>}
                />

                <div className="candidate-summary">
                  <div><small>PENDENTES</small><strong>{candidates.filter(item => item.estado === 'pendente').length}</strong></div>
                  <div><small>ACEITES</small><strong>{candidates.filter(item => item.estado === 'aceite').length}</strong></div>
                  <div><small>REJEITADOS</small><strong>{candidates.filter(item => item.estado === 'rejeitado').length}</strong></div>
                </div>

                <div className="candidate-list">
                  {candidates.map(candidate => {
                    const edit = candidateEdits[candidate.candidato_ID] || candidate
                    const pending = candidate.estado === 'pendente'

                    return (
                      <article className="candidate-card" key={candidate.candidato_ID}>
                        <div className="candidate-heading">
                          <div>
                            <span className="eyebrow">CANDIDATO #{candidate.candidato_ID}</span>
                            <h3>{candidate.nome_comum}</h3>
                            <p>PubChem CID: {display(candidate.pubchem_CID)} · CAS: {display(candidate.CAS)}</p>
                          </div>
                          <Status variant={candidate.estado === 'aceite' ? 'success' : candidate.estado === 'rejeitado' ? 'danger' : 'warning'}>
                            {candidate.estado}
                          </Status>
                        </div>

                        {pending && (
                          <>
                            <div className="form-grid candidate-fields">
                              {[
                                ['nome_comum', 'Nome comum'],
                                ['nome_IUPAC', 'Nome IUPAC'],
                                ['CAS', 'CAS'],
                                ['formula_quimica', 'Fórmula química'],
                                ['massa_molar', 'Massa molar'],
                                ['massa_volumica', 'Massa volúmica'],
                              ].map(([key, label]) => (
                                <Field
                                  key={key}
                                  label={label}
                                  value={edit[key] ?? ''}
                                  onChange={event => setCandidateEdits({
                                    ...candidateEdits,
                                    [candidate.candidato_ID]: {
                                      ...edit,
                                      [key]: event.target.value,
                                    },
                                  })}
                                />
                              ))}

                              <SelectField
                                label="Estado físico"
                                value={edit.estado_fisico || ''}
                                onChange={event => setCandidateEdits({
                                  ...candidateEdits,
                                  [candidate.candidato_ID]: {
                                    ...edit,
                                    estado_fisico: event.target.value,
                                  },
                                })}
                              >
                                <option value="">Não indicado</option>
                                <option value="solido">Sólido</option>
                                <option value="liquido">Líquido</option>
                                <option value="gasoso">Gasoso</option>
                              </SelectField>
                            </div>

                            <div className="candidate-actions">
                              <button className="button button-outline" onClick={() => saveCandidate(candidate)}>Guardar correções</button>
                              <button className="button button-primary" onClick={() => approveCandidate(candidate)}>Aprovar e adicionar ao catálogo</button>
                            </div>

                            <div className="reject-controls">
                              <input
                                value={rejectReasons[candidate.candidato_ID] || ''}
                                onChange={event => setRejectReasons({
                                  ...rejectReasons,
                                  [candidate.candidato_ID]: event.target.value,
                                })}
                                placeholder="Motivo da rejeição..."
                              />
                              <button className="button button-danger" onClick={() => rejectCandidate(candidate)}>Rejeitar</button>
                            </div>
                          </>
                        )}

                        {!pending && (
                          <p className="candidate-decision">
                            {candidate.estado === 'aceite'
                              ? `Produto associado: ${display(candidate.produto_ID)}`
                              : `Motivo: ${display(candidate.motivo_rejeicao)}`}
                          </p>
                        )}
                      </article>
                    )
                  })}
                </div>

                {!candidates.length && <EmptyState title="Não existem candidatos" description="Os compostos submetidos através da pesquisa PubChem aparecerão aqui para revisão." />}
              </>
            )}

            {adminTab === 'nist' && (
              <>
                <PageTitle title="Importação NIST" description="Pesquisa uma ficha no NIST Chemistry WebBook e associa os dados a um produto já existente no ChemSafe." />

                <form className="panel search-panel" onSubmit={searchNist}>
                  <label className="field">
                    <span>Nome do composto ou número CAS</span>
                    <input value={nistTerm} onChange={event => setNistTerm(event.target.value)} placeholder="Ex.: acetone ou 67-64-1" required />
                  </label>
                  <button className="button button-primary" disabled={busyAction === 'nist-search'}>
                    {busyAction === 'nist-search' ? 'A pesquisar...' : 'Pesquisar no NIST'}
                  </button>
                </form>

                {nistResult && (
                  <article className="panel nist-result">
                    <div className="candidate-heading">
                      <div>
                        <Status variant="info">NIST Chemistry WebBook</Status>
                        <h3>{nistResult.nome_NIST}</h3>
                        <p>Identificador: {nistResult.identificador_NIST}</p>
                      </div>
                    </div>

                    <div className="properties-grid">
                      <div><small>CAS</small><strong>{display(nistResult.CAS)}</strong></div>
                      <div><small>FÓRMULA</small><strong>{display(nistResult.formula_NIST)}</strong></div>
                      <div><small>MASSA MOLAR</small><strong>{nistResult.massa_molar_NIST ? `${nistResult.massa_molar_NIST} g/mol` : '—'}</strong></div>
                      <div><small>PROPRIEDADES EXTRAÍDAS</small><strong>{nistResult.propriedades?.length || 0}</strong></div>
                    </div>

                    <div className="nist-import-row">
                      <SelectField label="Associar ao produto ChemSafe" value={nistProductId} onChange={event => setNistProductId(event.target.value)}>
                        <option value="">Selecionar produto...</option>
                        {products.map(product => (
                          <option key={product.produto_ID} value={product.produto_ID}>
                            {product.nome_comum} — {product.CAS || 'Sem CAS'}
                          </option>
                        ))}
                      </SelectField>
                      <button className="button button-primary" disabled={busyAction === 'nist-import'} onClick={importNist}>
                        {busyAction === 'nist-import' ? 'A importar...' : 'Importar dados NIST'}
                      </button>
                    </div>
                  </article>
                )}
              </>
            )}
          </section>
        )}

        {page === 'traducao' && (
          <section className="page-content">
            <PageTitle title="Tradução técnica" description="Traduz texto técnico com o serviço DeepL configurado no backend." />

            <form className="panel translation-panel" onSubmit={translateText}>
              <label className="field">
                <span>Texto a traduzir</span>
                <textarea
                  rows={9}
                  maxLength={5000}
                  value={translation.texto}
                  onChange={event => setTranslation({ ...translation, texto: event.target.value })}
                  placeholder="Introduz o texto técnico..."
                  required
                />
              </label>

              <div className="translation-footer">
                <small>{translation.texto.length}/5000 caracteres</small>
                <SelectField label="Idioma de destino" value={translation.idioma_destino} onChange={event => setTranslation({ ...translation, idioma_destino: event.target.value })}>
                  <option value="PT-PT">Português (Portugal)</option>
                  <option value="EN-GB">English (UK)</option>
                  <option value="ES">Español</option>
                  <option value="FR">Français</option>
                  <option value="DE">Deutsch</option>
                </SelectField>
                <button className="button button-primary" disabled={busyAction === 'translate'}>
                  {busyAction === 'translate' ? 'A traduzir...' : 'Traduzir texto'}
                </button>
              </div>
            </form>

            {translationResult && (
              <section className="panel translation-result">
                <div className="result-heading">
                  <div><span className="eyebrow">RESULTADO</span><h3>Texto traduzido</h3></div>
                  <button className="button button-outline" onClick={() => {
                    navigator.clipboard.writeText(translationResult.texto_traduzido || '')
                    flash('Tradução copiada.')
                  }}>Copiar texto</button>
                </div>
                <p>{translationResult.texto_traduzido}</p>
                <small>Destino: {display(translationResult.idioma_destino)}</small>
              </section>
            )}
          </section>
        )}

        {page === 'perfil' && (
          <section className="page-content">
            <PageTitle title="Perfil" description="Consulta e atualiza as preferências da tua conta." />

            <form className="panel profile-panel" onSubmit={saveProfile}>
              <div className="profile-avatar-large">
                {(user?.nome_utilizador || user?.email || 'C').slice(0, 1).toUpperCase()}
              </div>
              <div className="profile-identity">
                <h3>{display(user?.nome_utilizador, 'Utilizador ChemSafe')}</h3>
                <p>{display(user?.email)}</p>
                <Status variant={isAdmin ? 'success' : 'neutral'}>{isAdmin ? 'Administrador' : 'Utilizador'}</Status>
              </div>

              <div className="profile-preferences">
                <SelectField label="Idioma da aplicação" value={lang} onChange={event => setLang(event.target.value)}>
                  <option value="pt">Português</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </SelectField>
                <SelectField label="Tema visual" value={theme} onChange={event => setTheme(event.target.value)}>
                  <option value="dark">Escuro</option>
                  <option value="light">Claro</option>
                </SelectField>
              </div>

              <button className="button button-primary">Guardar preferências</button>
            </form>
          </section>
        )}

        {page === 'admin' && !isAdmin && (
          <section className="page-content">
            <EmptyState title="Acesso reservado" description="Esta área só está disponível para administradores." />
          </section>
        )}

        <footer className="app-footer">
          <span>ChemSafe</span>
          <span>Gestão de segurança química</span>
          <span>{new Date().getFullYear()}</span>
        </footer>
      </main>
    </div>
  )
}

export default App