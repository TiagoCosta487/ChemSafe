import { useEffect, useState } from 'react'
import {
  PageTitle,
  SelectField,
  Status,
} from '../components/ui/index.jsx'
import { display } from '../utils/data.js'

const translations = {
  pt: {
    title: 'Perfil e preferências',
    description: 'Consulta os dados da tua conta e personaliza a experiência ChemSafe.',
    username: 'Nome de utilizador',
    email: 'Endereço de email',
    role: 'Tipo de conta',
    language: 'Idioma da aplicação',
    theme: 'Tema visual',
    dark: 'Escuro',
    light: 'Claro',
    save: 'Guardar alterações',
    administrator: 'Administrador',
    user: 'Utilizador',
    placeholder: 'O teu nome de utilizador',
  },
  en: {
    title: 'Profile and preferences',
    description: 'View your account details and customize your ChemSafe experience.',
    username: 'Username',
    email: 'Email address',
    role: 'Account type',
    language: 'Application language',
    theme: 'Appearance',
    dark: 'Dark',
    light: 'Light',
    save: 'Save changes',
    administrator: 'Administrator',
    user: 'User',
    placeholder: 'Your username',
  },
  es: {
    title: 'Perfil y preferencias',
    description: 'Consulta los datos de tu cuenta y personaliza ChemSafe.',
    username: 'Nombre de usuario',
    email: 'Dirección de correo electrónico',
    role: 'Tipo de cuenta',
    language: 'Idioma de la aplicación',
    theme: 'Tema visual',
    dark: 'Oscuro',
    light: 'Claro',
    save: 'Guardar cambios',
    administrator: 'Administrador',
    user: 'Usuario',
    placeholder: 'Tu nombre de usuario',
  },
}

export default function Perfil({
  user,
  isAdmin,
  language,
  setLanguage,
  theme,
  setTheme,
  onSave,
}) {
  const text = translations[language] || translations.pt

  const [username, setUsername] = useState(
    user?.nome_utilizador || '',
  )

  useEffect(() => {
    setUsername(user?.nome_utilizador || '')
  }, [user?.nome_utilizador])

  function submitProfile(event) {
    event.preventDefault()
    onSave(event, username)
  }

  return (
    <section className="page-content">
      <PageTitle
        title={text.title}
        description={text.description}
      />

      <form
        className="panel profile-panel"
        onSubmit={submitProfile}
      >
        <div className="profile-avatar-large">
          {(username || user?.email || 'C')
            .slice(0, 1)
            .toUpperCase()}
        </div>

        <div className="profile-identity">
          <h3>{display(username, text.username)}</h3>
          <p>{display(user?.email)}</p>

          <Status variant={isAdmin ? 'success' : 'neutral'}>
            {isAdmin ? text.administrator : text.user}
          </Status>
        </div>

        <div className="profile-preferences">
          <label className="field">
            <span>{text.username}</span>
            <input
              type="text"
              value={username}
              onChange={event => setUsername(event.target.value)}
              placeholder={text.placeholder}
              maxLength={100}
              required
            />
          </label>

          <label className="field">
            <span>{text.email}</span>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              readOnly
            />
          </label>

          <SelectField
            label={text.language}
            value={language}
            onChange={event => setLanguage(event.target.value)}
          >
            <option value="pt">Português</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </SelectField>

          <SelectField
            label={text.theme}
            value={theme}
            onChange={event => setTheme(event.target.value)}
          >
            <option value="dark">{text.dark}</option>
            <option value="light">{text.light}</option>
          </SelectField>
        </div>

        <button
          className="button button-primary"
          type="submit"
          disabled={!username.trim()}
        >
          {text.save}
        </button>
      </form>
    </section>
  )
}