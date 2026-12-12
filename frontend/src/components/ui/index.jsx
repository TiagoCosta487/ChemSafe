
export function PageTitle({
  eyebrow = 'CHEMSAFE',
  title,
  description,
  action,
}) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {action && (
        <div className="heading-action">{action}</div>
      )}
    </div>
  )
}

export function Field({ label, hint, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
      {hint && <small>{hint}</small>}
    </label>
  )
}

export function SelectField({ label, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...props}>{children}</select>
    </label>
  )
}

export function EmptyState({
  title = 'Sem dados para apresentar',
  description,
}) {
  return (
    <div className="empty-state">
      <span className="empty-icon">⌕</span>
      <strong>{title}</strong>
      {description && <p>{description}</p>}
    </div>
  )
}

export function Status({
  children,
  variant = 'neutral',
}) {
  return (
    <span className={`status status-${variant}`}>
      {children}
    </span>
  )
}

export function Message({
  type = 'success',
  onClose,
  children,
}) {
  return (
    <div
      className={`message message-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <span>{children}</span>

      {onClose && (
        <button
          type="button"
          className="message-close"
          onClick={onClose}
          aria-label="Fechar mensagem"
        >
          ×
        </button>
      )}
    </div>
  )
}
