
import { useCallback, useEffect, useState } from 'react'
import './App.css'

import AppSidebar from './components/layout/AppSidebar.jsx'
import { apiRequest } from './services/api.js'
import { EMPTY_AUTH, getArray } from './utils/data.js'
import { Message } from './components/ui/index.jsx'

import Autenticacao from './pages/Autenticacao.jsx'
import Catalogo from './pages/Catalogo.jsx'
import ProdutoDetalhe from './pages/ProdutoDetalhe.jsx'
import Listas from './pages/Listas.jsx'
import Armazenamento from './pages/Armazenamento.jsx'
import Incompatibilidades from './pages/Incompatibilidades.jsx'
import Perfil from './pages/Perfil.jsx'

import { installTranslations } from './i18n/translations.js'

const PAGE_NAMES = {
  catalogo: 'Catálogo químico',
  detalhe: 'Ficha do composto',
  armazenamento: 'Armazenamento',
  incompatibilidades: 'Incompatibilidades',
  listas: 'As minhas listas',
  listaDetalhe: 'Detalhe da lista',
  perfil: 'Perfil e preferências',
}

function App() {
  // =========================================================
  // ESTADO GERAL
  // =========================================================

  const [token, setToken] = useState(
    () => localStorage.getItem('chemsafe-token') || '',
  )

  const [user, setUser] = useState(null)
  const [page, setPage] = useState('catalogo')

  const [theme, setTheme] = useState(
    () => localStorage.getItem('chemsafe-theme') || 'dark',
  )

  const [lang, setLang] = useState(
    () => localStorage.getItem('chemsafe-lang') || 'pt',
  )

  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () =>
      localStorage.getItem('chemsafe-sidebar-collapsed') === 'true',
  )

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const isAdmin = user?.papel === 'administrador'

  // =========================================================
  // DADOS DA APLICAÇÃO
  // =========================================================

  const [products, setProducts] = useState([])
  const [lists, setLists] = useState([])
  const [locations, setLocations] = useState([])
  const [storage, setStorage] = useState([])
  const [storageReferences, setStorageReferences] = useState([])

  const [incompatibilities, setIncompatibilities] = useState([])
  const [productIncompatibilities, setProductIncompatibilities] =
    useState([])

  // =========================================================
  // FICHA DO COMPOSTO
  // =========================================================

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [hazards, setHazards] = useState([])
  const [safetySheets, setSafetySheets] = useState([])
  const [productNist, setProductNist] = useState(null)

  // =========================================================
  // LISTAS
  // =========================================================

  const [selectedList, setSelectedList] = useState(null)
  const [listProducts, setListProducts] = useState([])

  const [listForm, setListForm] = useState({
    nome: '',
    descricao: '',
    cor: '#38a968',
  })

  // =========================================================
  // AUTENTICAÇÃO
  // =========================================================

  const [authMode, setAuthMode] = useState('login')
  const [auth, setAuth] = useState(EMPTY_AUTH)

  
  // =========================================================
  // COMUNICAÇÃO COM O BACKEND
  // =========================================================

  const request = useCallback(
    (path, options = {}) =>
      apiRequest(path, {
        token,
        ...options,
      }),
    [token],
  )

  // =========================================================
  // MENSAGENS
  // =========================================================

  const flash = useCallback(message => {
    setNotice(message)
    setError('')
  }, [])

  const fail = useCallback(err => {
    setError(err?.message || 'Ocorreu um erro inesperado.')
    setNotice('')
  }, [])

  const clearMessages = useCallback(() => {
    setError('')
    setNotice('')
  }, [])

  // =========================================================
  // CARREGAMENTO DE DADOS
  // =========================================================

  const loadProducts = useCallback(async () => {
    const data = await request('/produtos')
    setProducts(getArray(data, 'produtos'))
  }, [request])

  const loadLists = useCallback(async () => {
    const data = await request('/listas')
    setLists(getArray(data, 'listas'))
  }, [request])

  const loadLocations = useCallback(async () => {
    const data = await request('/locais')
    setLocations(getArray(data, 'locais'))
  }, [request])

  const loadStorage = useCallback(async () => {
    const data = await request('/armazenamento')

    setStorage(
      getArray(data, 'armazenamentos', 'armazenamento'),
    )
  }, [request])

  const loadStorageReferences = useCallback(async () => {
    const data = await request('/referencias-armazenamento')

    setStorageReferences(
      getArray(data, 'referencias'),
    )
  }, [request])

  const loadIncompatibilities = useCallback(async () => {
    const data = await request('/incompatibilidades')

    setIncompatibilities(
      getArray(data, 'incompatibilidades'),
    )
  }, [request])


  // =========================================================
  // ATUALIZAÇÃO GERAL DA APLICAÇÃO
  // =========================================================

  const refreshApp = useCallback(async () => {
    if (!token) return

    setLoading(true)
    clearMessages()

    try {
      const profile = await request('/auth/perfil')

      const account =
        profile.utilizador ||
        profile.conta ||
        profile

      setUser(account)

      const tasks = [
        loadProducts(),
        loadLists(),
        loadLocations(),
        loadStorage(),
        loadStorageReferences(),
        loadIncompatibilities(),
      ]


      const results = await Promise.allSettled(tasks)

      const failedTasks = results.filter(
        result => result.status === 'rejected',
      )

      if (failedTasks.length > 0) {
        flash(
          'Sessão iniciada. Algumas secções não conseguiram atualizar os dados.',
        )
      }
    } catch (err) {
      if (/401|token|autentica/i.test(err.message || '')) {
        localStorage.removeItem('chemsafe-token')

        setToken('')
        setUser(null)
      }

      fail(err)
    } finally {
      setLoading(false)
    }
  }, [
    token,
    request,
    clearMessages,
    loadProducts,
    loadLists,
    loadLocations,
    loadStorage,
    loadStorageReferences,
    loadIncompatibilities,
    flash,
    fail,
  ])

  // =========================================================
  // PREFERÊNCIAS E CONFIGURAÇÕES
  // =========================================================

  useEffect(() => {
    localStorage.setItem('chemsafe-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('chemsafe-lang', lang)

    const stopTranslations = installTranslations(lang)

    return stopTranslations
  }, [lang])

  useEffect(() => {
    localStorage.setItem(
      'chemsafe-sidebar-collapsed',
      String(sidebarCollapsed),
    )
  }, [sidebarCollapsed])

  // =========================================================
  // EFEITOS DE AUTENTICAÇÃO E CARREGAMENTO
  // =========================================================

  useEffect(() => {
    if (token) {
      refreshApp()
    }
  }, [token, refreshApp])

  

  // =========================================================
  // AUTENTICAÇÃO
  // =========================================================

  async function submitAuth(event) {
    event.preventDefault()

    setLoading(true)
    clearMessages()

    try {
      const endpoint =
        authMode === 'login'
          ? '/auth/login'
          : '/auth/registar'

      const payload =
        authMode === 'login'
          ? {
              email: auth.email.trim(),
              password: auth.password,
            }
          : {
              email: auth.email.trim(),
              password: auth.password,
              nome_utilizador: auth.nome_utilizador.trim(),
              idioma: auth.idioma || lang,
            }

      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      const newToken =
        data.token ||
        data.accessToken

      if (!newToken) {
        throw new Error(
          'O servidor não devolveu um token de autenticação.',
        )
      }

      localStorage.setItem(
        'chemsafe-token',
        newToken,
      )

      setUser(
        data.utilizador ||
        data.conta ||
        null,
      )

      setAuth(EMPTY_AUTH)
      setPage('catalogo')
      setToken(newToken)

      flash(
        authMode === 'login'
          ? 'Sessão iniciada com sucesso.'
          : 'Conta criada com sucesso.',
      )
    } catch (err) {
      fail(err)
    } finally {
      setLoading(false)
    }
  }

  // =========================================================
  // TERMINAR SESSÃO
  // =========================================================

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
    setProductIncompatibilities([])

    setSelectedProduct(null)
    setHazards([])
    setSafetySheets([])
    setProductNist(null)

    setSelectedList(null)
    setListProducts([])

    setPubchemTerm('')
    setPubchemResults([])

    setNistTerm('')
    setNistResult(null)
    setNistProductId('')

    setBusyAction('')
    setLoading(false)

    setPage('catalogo')

    clearMessages()
  }

  // =========================================================
  // NAVEGAÇÃO
  // =========================================================

  function navigate(nextPage) {
    setPage(nextPage)
    clearMessages()

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // =========================================================
  // CATÁLOGO E FICHA DO COMPOSTO
  // =========================================================

  async function openProduct(product) {
    setSelectedProduct(product)
    setPage('detalhe')

    setLoading(true)
    clearMessages()

    setHazards([])
    setSafetySheets([])
    setProductNist(null)
    setProductIncompatibilities([])

    try {
      // Cada consulta é tratada independentemente.
      // Uma falha numa secção não impede as restantes de carregar.

      const results = await Promise.allSettled([
        request(
          `/produtos/${product.produto_ID}/perigos`,
        ),

        request(
          `/fichas-seguranca/produto/${product.produto_ID}`,
        ),

        request('/incompatibilidades'),
      ])

      const [hazardResult, sheetResult, incompatResult] =
        results

      const failedSections = []

      if (hazardResult.status === 'fulfilled') {
        setHazards(
          getArray(hazardResult.value, 'perigos'),
        )
      } else {
        failedSections.push('perigos')
      }

      if (sheetResult.status === 'fulfilled') {
        setSafetySheets(
          getArray(sheetResult.value, 'fichas'),
        )
      } else {
        failedSections.push('fichas de segurança')
      }

      if (incompatResult.status === 'fulfilled') {
        const all = getArray(
          incompatResult.value,
          'incompatibilidades',
        )

        setProductIncompatibilities(
          all.filter(item =>
            Number(item.produto_A_ID) ===
              Number(product.produto_ID) ||
            Number(item.produto_B_ID) ===
              Number(product.produto_ID) ||
            item.produto_A === product.nome_comum ||
            item.produto_B === product.nome_comum,
          ),
        )
      } else {
        failedSections.push('incompatibilidades')
      }

      // Dados NIST são opcionais.
      try {
        const nistData = await request(
          `/nist/produto/${product.produto_ID}`,
        )

        setProductNist(
          nistData.produto || nistData,
        )
      } catch {
        setProductNist(null)
      }

      if (failedSections.length > 0) {
        flash(
          `Ficha aberta, mas não foi possível carregar: ${failedSections.join(', ')}.`,
        )
      }
    } catch (err) {
      fail(err)
    } finally {
      setLoading(false)
    }
  }

  // =========================================================
  // LISTAS PESSOAIS
  // =========================================================

  async function createList(event) {
    event.preventDefault()

    try {
      await request('/listas', {
        method: 'POST',
        body: JSON.stringify(listForm),
      })

      setListForm({
        nome: '',
        descricao: '',
        cor: '#38a968',
      })

      await loadLists()

      flash('Lista criada com sucesso.')
    } catch (err) {
      fail(err)
    }
  }

  async function updateList(listId, form) {
    try {
      const payload = {
        nome: form.nome.trim(),
        descricao: form.descricao?.trim() || '',
        cor: form.cor || '#38a968',
      }

      if (!payload.nome) {
        throw new Error(
          'O nome da lista é obrigatório.',
        )
      }

      await request(`/listas/${listId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })

      await loadLists()

      setSelectedList(current =>
        current &&
        Number(current.lista_ID) === Number(listId)
          ? { ...current, ...payload }
          : current,
      )

      flash('Lista atualizada com sucesso.')
    } catch (err) {
      fail(err)
      throw err
    }
  }

  async function openList(list) {
    setSelectedList(list)
    setPage('listaDetalhe')
    setListProducts([])

    try {
      const data = await request(
        `/listas/${list.lista_ID}`,
      )

      setListProducts(
        getArray(data, 'produtos', 'listaProdutos'),
      )
    } catch (err) {
      fail(err)
    }
  }

  async function addToList(listId, productId) {
    try {
      await request(
        `/listas/${listId}/produtos`,
        {
          method: 'POST',
          body: JSON.stringify({
            produto_ID: Number(productId),
          }),
        },
      )

      await loadLists()

      if (
        selectedList &&
        Number(selectedList.lista_ID) === Number(listId)
      ) {
        await openList(selectedList)
      }

      flash('Produto adicionado à lista.')
    } catch (err) {
      fail(err)
    }
  }

  async function removeFromList(listId, productId) {
    try {
      await request(
        `/listas/${listId}/produtos/${productId}`,
        {
          method: 'DELETE',
        },
      )

      await loadLists()

      if (
        selectedList &&
        Number(selectedList.lista_ID) === Number(listId)
      ) {
        await openList(selectedList)
      }

      flash('Produto removido da lista.')
    } catch (err) {
      fail(err)
    }
  }

  async function deleteList(list) {
    const confirmed = window.confirm(
      `Queres eliminar a lista "${list.nome}"?`,
    )

    if (!confirmed) return

    try {
      await request(
        `/listas/${list.lista_ID}`,
        {
          method: 'DELETE',
        },
      )

      await loadLists()

      if (
        selectedList &&
        Number(selectedList.lista_ID) === Number(list.lista_ID)
      ) {
        setSelectedList(null)
        setListProducts([])
        setPage('listas')
      }

      flash('Lista eliminada.')
    } catch (err) {
      fail(err)
    }
  }


  // =========================================================
  // PERFIL DO UTILIZADOR
  // =========================================================

  async function saveProfile(event, nomeUtilizador) {
    event.preventDefault()

    const nome = String(
      nomeUtilizador || '',
    ).trim()

    if (!nome) {
      return fail(
        new Error(
          'O nome de utilizador é obrigatório.',
        ),
      )
    }

    if (nome.length > 100) {
      return fail(
        new Error(
          'O nome de utilizador não pode ultrapassar 100 caracteres.',
        ),
      )
    }

    try {
      await request('/auth/perfil', {
        method: 'PUT',
        body: JSON.stringify({
          nome_utilizador: nome,
          idioma: lang,
        }),
      })

      setUser(current => ({
        ...current,
        nome_utilizador: nome,
        idioma: lang,
      }))

      flash('Perfil atualizado com sucesso.')
    } catch (err) {
      fail(err)
    }
  }

  // =========================================================
  // ATUALIZAÇÃO DO ARMAZENAMENTO
  // =========================================================

  async function refreshStorageArea() {
    const results = await Promise.allSettled([
      loadStorage(),
      loadLocations(),
      loadStorageReferences(),
    ])

    const failed = results.find(
      result => result.status === 'rejected',
    )

    if (failed) {
      fail(failed.reason)
    }
  }

  // =========================================================
  // TÍTULO DA PÁGINA
  // =========================================================

  const pageName =
    page === 'detalhe'
      ? selectedProduct?.nome_comum ||
        'Ficha do composto'
      : page === 'listaDetalhe'
        ? selectedList?.nome ||
          'Detalhe da lista'
        : PAGE_NAMES[page] ||
          'ChemSafe'

  // =========================================================
  // ECRÃ DE AUTENTICAÇÃO
  // =========================================================

  if (!token) {
    return (
      <Autenticacao
        mode={authMode}
        setMode={setAuthMode}
        values={auth}
        setValues={setAuth}
        language={lang}
        setLanguage={setLang}
        loading={loading}
        error={error}
        onSubmit={submitAuth}
        clearMessages={clearMessages}
      />
    )
  }

  // =========================================================
  // APLICAÇÃO PRINCIPAL
  // =========================================================

  return (
    <div
      className={`app-shell ${
        sidebarCollapsed
          ? 'app-shell-collapsed'
          : ''
      }`}
    >
      <AppSidebar
        page={page}
        user={user}
        isAdmin={isAdmin}
        collapsed={sidebarCollapsed}
        onToggle={() =>
          setSidebarCollapsed(value => !value)
        }
        onNavigate={navigate}
        onLogout={logout}
      />

      <main className="main-area">

        {/* CABEÇALHO */}

        <header className="topbar">
          <div className="topbar-title">
            <span className="top-kicker">
              CHEMSAFE / {pageName}
            </span>

            <h1>{pageName}</h1>
          </div>

          <div className="topbar-actions">
            <span
              className={`role-indicator ${
                isAdmin ? 'role-admin' : ''
              }`}
            >
              <span />

              {isAdmin
                ? 'Administrador'
                : 'Utilizador'}
            </span>

            <button
              type="button"
              className="icon-button"
              onClick={refreshApp}
              title="Atualizar dados"
              aria-label="Atualizar dados"
              disabled={loading}
            >
              ↻
            </button>

            <select
              className="top-select"
              value={lang}
              onChange={event =>
                setLang(event.target.value)
              }
              aria-label="Idioma"
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>

            <button
              type="button"
              className="icon-button"
              onClick={() =>
                setTheme(value =>
                  value === 'dark'
                    ? 'light'
                    : 'dark',
                )
              }
              title="Alternar tema"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? '☼' : '☾'}
            </button>
          </div>
        </header>

        {/* MENSAGENS */}

        {(error || notice) && (
          <Message
            type={error ? 'error' : 'success'}
            onClose={clearMessages}
          >
            {error || notice}
          </Message>
        )}

        {/* INDICADOR DE CARREGAMENTO */}

        {loading && (
          <div className="loading-track">
            <span />
          </div>
        )}

        {/* CATÁLOGO */}

        {page === 'catalogo' && (
          <Catalogo
            products={products}
            onOpenProduct={openProduct}
            onRefresh={loadProducts}
            lang={lang}
          />
        )}

        {/* FICHA DO COMPOSTO */}

        {page === 'detalhe' && (
          <ProdutoDetalhe
            product={selectedProduct}
            hazards={hazards}
            sheets={safetySheets}
            incompatibilities={productIncompatibilities}
            nist={productNist}
            onBack={() => navigate('catalogo')}
            lang={lang}
          />
        )}

        {/* LISTAS */}

        {(page === 'listas' ||
          page === 'listaDetalhe') && (
          <Listas
            lists={lists}
            products={products}
            selectedList={
              page === 'listaDetalhe'
                ? selectedList
                : null
            }
            listProducts={listProducts}
            listForm={listForm}
            setListForm={setListForm}
            onCreate={createList}
            onOpen={openList}
            onDelete={deleteList}
            onAdd={addToList}
            onRemove={removeFromList}
            onUpdate={updateList}
            lang={lang}
            onBack={() => {
              setSelectedList(null)
              setListProducts([])
              setPage('listas')
            }}
          />
        )}

        {/* ARMAZENAMENTO */}

        {page === 'armazenamento' && (
          <Armazenamento
            storage={storage}
            products={products}
            locations={locations}
            references={storageReferences}
            isAdmin={isAdmin}
            request={request}
            onRefresh={refreshStorageArea}
            flash={flash}
            fail={fail}
            lang={lang}
          />
        )}

        {/* INCOMPATIBILIDADES */}

        {page === 'incompatibilidades' && (
          <Incompatibilidades
            items={incompatibilities}
            onRefresh={loadIncompatibilities}
            lang={lang}
          />
        )}

        {/* PERFIL */}

        {page === 'perfil' && (
          <Perfil
            user={user}
            isAdmin={isAdmin}
            language={lang}
            setLanguage={setLang}
            theme={theme}
            setTheme={setTheme}
            onSave={saveProfile}
          />
        )}

        {/* RODAPÉ */}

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
