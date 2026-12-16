
const NAVIGATION = [
  {
    id: 'catalogo',
    label: 'Catálogo químico',
    icon: '⚗',
  },
  {
    id: 'armazenamento',
    label: 'Armazenamento',
    icon: '▦',
  },
  {
    id: 'incompatibilidades',
    label: 'Incompatibilidades',
    icon: '⚠',
  },
  {
    id: 'listas',
    label: 'As minhas listas',
    icon: '☷',
  },
  {
    id: 'perfil',
    label: 'Perfil e preferências',
    icon: '◉',
  },
]

export default function AppSidebar({
  page,
  user,
  isAdmin,
  collapsed,
  onToggle,
  onNavigate,
  onLogout,
}) {
  const activePage =
    page === 'detalhe'
      ? 'catalogo'
      : page === 'listaDetalhe'
        ? 'listas'
        : page

  const username =
    user?.nome_utilizador ||
    user?.email ||
    'Utilizador ChemSafe'

  const avatarLetter = username
    .trim()
    .charAt(0)
    .toUpperCase() || 'C'

  return (
    <aside
      className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}
      aria-label="Menu principal do ChemSafe"
    >
      <div className="sidebar-brand-row">
        <div
          className="brand"
          title="ChemSafe"
          aria-label="ChemSafe"
        >
          <span
            className="brand-symbol"
            aria-hidden="true"
          >
            ⚗
          </span>

          {!collapsed && (
            <span>
              Chem<span>Safe</span>
            </span>
          )}
        </div>

        <button
          className="sidebar-toggle"
          type="button"
          onClick={onToggle}
          title={collapsed ? 'Expandir menu' : 'Recolher menu'}
          aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
          aria-expanded={!collapsed}
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>

      {!collapsed && (
        <p className="nav-caption">
          ESPAÇO DE TRABALHO
        </p>
      )}

      <nav
        className="side-nav"
        aria-label="Navegação principal"
      >
        {NAVIGATION.map(item => {
          const active = activePage === item.id

          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              title={collapsed ? item.label : undefined}
              aria-current={active ? 'page' : undefined}
            >
              <span
                className="nav-icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>

              {!collapsed && (
                <span className="nav-label">
                  {item.label}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-account">
        <div
          className="account-avatar"
          aria-label={`Utilizador ${username}`}
          title={username}
        >
          {avatarLetter}
        </div>

        {!collapsed && (
          <div className="account-info">
            <strong title={username}>
              {username}
            </strong>

            <small>
              {isAdmin ? 'Administrador' : 'Utilizador'}
            </small>
          </div>
        )}

        <button
          className="logout-button"
          type="button"
          onClick={onLogout}
          title="Terminar sessão"
          aria-label="Terminar sessão"
        >
          ↗
        </button>
      </div>
    </aside>
  )
}

