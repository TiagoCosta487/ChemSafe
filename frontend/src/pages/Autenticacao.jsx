
import heroImage from '../assets/hero.png'
import {
  Field,
  SelectField,
} from '../components/ui/index.jsx'

const LANGUAGES = [
  { value: 'pt', label: 'Português' },
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
]

const TEXTS = {
  pt: {
    language: 'Idioma',
    register: 'CRIAR CONTA',
    welcome: 'BEM-VINDO DE VOLTA',
    createTitle: 'Criar conta',
    loginTitle: 'Iniciar sessão',
    createDescription: 'Cria uma conta para começares a utilizar a plataforma.',
    loginDescription: 'Introduz as tuas credenciais para aceder ao ChemSafe.',
    username: 'Nome de utilizador',
    email: 'Endereço de email',
    password: 'Palavra-passe',
    preferredLanguage: 'Idioma preferido',
    processing: 'A processar...',
    createButton: 'Criar conta',
    loginButton: 'Entrar no ChemSafe',
    haveAccount: 'Já tens conta? Inicia sessão',
    noAccount: 'Ainda não tens conta? Regista-te',
    reserved: 'Acesso reservado a utilizadores registados.',
    eyebrow: 'GESTÃO DE SEGURANÇA QUÍMICA',
    headline1: 'Conhecimento químico.',
    headline2: 'Armazenamento seguro.',
    description: 'Consulta compostos, acompanha perigos e incompatibilidades e organiza a segurança química do teu laboratório.',
    footer: 'Plataforma de gestão química',
  },

  en: {
    language: 'Language',
    register: 'CREATE ACCOUNT',
    welcome: 'WELCOME BACK',
    createTitle: 'Create account',
    loginTitle: 'Sign in',
    createDescription: 'Create an account to start using the platform.',
    loginDescription: 'Enter your credentials to access ChemSafe.',
    username: 'Username',
    email: 'Email address',
    password: 'Password',
    preferredLanguage: 'Preferred language',
    processing: 'Processing...',
    createButton: 'Create account',
    loginButton: 'Sign in to ChemSafe',
    haveAccount: 'Already have an account? Sign in',
    noAccount: "Don't have an account yet? Register",
    reserved: 'Access restricted to registered users.',
    eyebrow: 'CHEMICAL SAFETY MANAGEMENT',
    headline1: 'Chemical knowledge.',
    headline2: 'Safe storage.',
    description: 'Explore compounds, monitor hazards and incompatibilities, and organise your laboratory chemical safety.',
    footer: 'Chemical management platform',
  },

  es: {
    language: 'Idioma',
    register: 'CREAR CUENTA',
    welcome: 'BIENVENIDO DE NUEVO',
    createTitle: 'Crear cuenta',
    loginTitle: 'Iniciar sesión',
    createDescription: 'Crea una cuenta para empezar a utilizar la plataforma.',
    loginDescription: 'Introduce tus credenciales para acceder a ChemSafe.',
    username: 'Nombre de usuario',
    email: 'Correo electrónico',
    password: 'Contraseña',
    preferredLanguage: 'Idioma preferido',
    processing: 'Procesando...',
    createButton: 'Crear cuenta',
    loginButton: 'Entrar en ChemSafe',
    haveAccount: '¿Ya tienes una cuenta? Inicia sesión',
    noAccount: '¿Todavía no tienes cuenta? Regístrate',
    reserved: 'Acceso reservado a usuarios registrados.',
    eyebrow: 'GESTIÓN DE SEGURIDAD QUÍMICA',
    headline1: 'Conocimiento químico.',
    headline2: 'Almacenamiento seguro.',
    description: 'Consulta compuestos, controla peligros e incompatibilidades y organiza la seguridad química de tu laboratorio.',
    footer: 'Plataforma de gestión química',
  },
}

export default function Autenticacao({
  mode,
  setMode,
  values,
  setValues,
  language,
  setLanguage,
  loading,
  error,
  onSubmit,
  clearMessages,
}) {
  const registering = mode === 'register'
  const text = TEXTS[TEXTS[language] ? language : 'pt']

  function updateValue(field, value) {
    setValues(current => ({
      ...current,
      [field]: value,
    }))
  }

  function changeLanguage(value) {
    setLanguage(value)
    updateValue('idioma', value)
  }

  function changeMode() {
    setMode(registering ? 'login' : 'register')
    clearMessages()
  }

  return (
    <main className="auth-shell">
      <section
        className="auth-visual"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(7, 23, 15, 0.88),
              rgba(7, 23, 15, 0.58)
            ),
            linear-gradient(
              0deg,
              rgba(7, 23, 15, 0.55),
              transparent 65%
            ),
            url("${heroImage}")
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="auth-brand">
          <span className="brand-symbol" aria-hidden="true">
            ⚗
          </span>

          <span>
            Chem<span>Safe</span>
          </span>
        </div>

        <div className="auth-copy">
          <span className="eyebrow">
            {text.eyebrow}
          </span>

          <h1>
            {text.headline1}
            <br />
            <em>{text.headline2}</em>
          </h1>

          <p>
            {text.description}
          </p>
        </div>

        <div className="auth-footer">
          CHEMSAFE
          <span>·</span>
          {text.footer}
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-language">
          <label htmlFor="auth-language">
            {text.language}
          </label>

          <select
            id="auth-language"
            value={language}
            onChange={event => changeLanguage(event.target.value)}
          >
            {LANGUAGES.map(item => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <form
          className="auth-form"
          onSubmit={onSubmit}
        >
          <span className="eyebrow">
            {registering ? text.register : text.welcome}
          </span>

          <h2>
            {registering ? text.createTitle : text.loginTitle}
          </h2>

          <p>
            {registering
              ? text.createDescription
              : text.loginDescription}
          </p>

          {registering && (
            <Field
              label={text.username}
              name="nome_utilizador"
              value={values.nome_utilizador || ''}
              onChange={event =>
                updateValue('nome_utilizador', event.target.value)
              }
              autoComplete="username"
              maxLength={100}
              required
            />
          )}

          <Field
            label={text.email}
            name="email"
            type="email"
            value={values.email || ''}
            onChange={event =>
              updateValue('email', event.target.value)
            }
            autoComplete="email"
            maxLength={254}
            required
          />

          <Field
            label={text.password}
            name="password"
            type="password"
            value={values.password || ''}
            onChange={event =>
              updateValue('password', event.target.value)
            }
            autoComplete={
              registering ? 'new-password' : 'current-password'
            }
            required
          />

          {registering && (
            <SelectField
              label={text.preferredLanguage}
              name="idioma"
              value={values.idioma || language || 'pt'}
              onChange={event =>
                updateValue('idioma', event.target.value)
              }
            >
              {LANGUAGES.map(item => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </SelectField>
          )}

          {error && (
            <div
              className="message message-error"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="button button-primary button-wide"
            disabled={loading}
          >
            {loading
              ? text.processing
              : registering
                ? text.createButton
                : text.loginButton}
          </button>

          <button
            type="button"
            className="link-button"
            onClick={changeMode}
            disabled={loading}
          >
            {registering ? text.haveAccount : text.noAccount}
          </button>
        </form>

        <p className="auth-note">
          {text.reserved}
        </p>
      </section>
    </main>
  )
}
