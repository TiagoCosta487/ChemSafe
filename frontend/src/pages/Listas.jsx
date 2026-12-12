import { useEffect, useState } from 'react'
import {
  EmptyState,
  Field,
  PageTitle,
  SelectField,
} from '../components/ui/index.jsx'
import { display } from '../utils/data.js'

const TEXT = {
  pt: {
    title: 'As minhas listas',
    description: 'Cria coleções pessoais e organiza os produtos químicos que consultas.',
    create: 'Criar nova lista',
    name: 'Nome da lista',
    listDescription: 'Descrição',
    color: 'Cor da lista',
    createButton: 'Criar lista',
    noDescription: 'Sem descrição.',
    products: 'produtos',
    edit: 'Editar',
    open: 'Abrir lista',
    delete: 'Eliminar',
    save: 'Guardar alterações',
    cancel: 'Cancelar',
    back: 'Voltar às listas',
    add: 'Adicionar produto',
    choose: 'Selecionar produto...',
    remove: 'Remover',
    cas: 'CAS',
    formula: 'Fórmula',
    action: 'Ação',
    emptyTitle: 'Ainda não criaste listas',
    emptyDescription: 'Cria uma lista para reunir os produtos que pretendes acompanhar.',
    emptyList: 'Esta lista está vazia',
    emptyListDescription: 'Adiciona produtos através do seletor acima.',
    fallback: 'Produtos guardados nesta lista.',
  },
  en: {
    title: 'My lists',
    description: 'Create personal collections and organize the chemicals you consult.',
    create: 'Create new list',
    name: 'List name',
    listDescription: 'Description',
    color: 'List color',
    createButton: 'Create list',
    noDescription: 'No description.',
    products: 'products',
    edit: 'Edit',
    open: 'Open list',
    delete: 'Delete',
    save: 'Save changes',
    cancel: 'Cancel',
    back: 'Back to lists',
    add: 'Add product',
    choose: 'Select product...',
    remove: 'Remove',
    cas: 'CAS',
    formula: 'Formula',
    action: 'Action',
    emptyTitle: 'No lists created yet',
    emptyDescription: 'Create a list to collect the products you want to track.',
    emptyList: 'This list is empty',
    emptyListDescription: 'Add products using the selector above.',
    fallback: 'Products saved in this list.',
  },
  es: {
    title: 'Mis listas',
    description: 'Crea colecciones personales y organiza los productos químicos que consultas.',
    create: 'Crear nueva lista',
    name: 'Nombre de la lista',
    listDescription: 'Descripción',
    color: 'Color de la lista',
    createButton: 'Crear lista',
    noDescription: 'Sin descripción.',
    products: 'productos',
    edit: 'Editar',
    open: 'Abrir lista',
    delete: 'Eliminar',
    save: 'Guardar cambios',
    cancel: 'Cancelar',
    back: 'Volver a las listas',
    add: 'Añadir producto',
    choose: 'Seleccionar producto...',
    remove: 'Eliminar',
    cas: 'CAS',
    formula: 'Fórmula',
    action: 'Acción',
    emptyTitle: 'Todavía no has creado listas',
    emptyDescription: 'Crea una lista para reunir los productos que quieres seguir.',
    emptyList: 'Esta lista está vacía',
    emptyListDescription: 'Añade productos mediante el selector superior.',
    fallback: 'Productos guardados en esta lista.',
  },
}

const EMPTY_EDIT = {
  nome: '',
  descricao: '',
  cor: '#38a968',
}

export default function Listas({
  lists = [],
  products = [],
  selectedList,
  listProducts = [],
  listForm,
  setListForm,
  onCreate,
  onOpen,
  onDelete,
  onAdd,
  onRemove,
  onUpdate,
  onBack,
  lang = 'pt',
}) {
  const text = TEXT[lang] || TEXT.pt
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState(EMPTY_EDIT)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setEditingId(null)
    setEditForm(EMPTY_EDIT)
  }, [selectedList?.lista_ID])

  function startEditing(list) {
    setEditingId(list.lista_ID)
    setEditForm({
      nome: list.nome || '',
      descricao: list.descricao || '',
      cor: list.cor || '#38a968',
    })
  }

  function cancelEditing() {
    setEditingId(null)
    setEditForm(EMPTY_EDIT)
  }

  async function saveEditing(event, listId) {
    event.preventDefault()

    const nome = editForm.nome.trim()

    if (!nome) {
      window.alert('O nome da lista é obrigatório.')
      return
    }

    if (nome.length > 150) {
      window.alert('O nome não pode ultrapassar 150 caracteres.')
      return
    }

    setSaving(true)

    try {
      await onUpdate(listId, {
        nome,
        descricao: editForm.descricao.trim(),
        cor: editForm.cor || '#38a968',
      })

      cancelEditing()
    } finally {
      setSaving(false)
    }
  }

  if (selectedList) {
    return (
      <section className="page-content">
        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          ← {text.back}
        </button>

        <PageTitle
          title={selectedList.nome}
          description={display(selectedList.descricao, text.fallback)}
        />

        <div className="panel">
          <div className="inline-add">
            <SelectField
              label={text.add}
              value=""
              onChange={event => {
                if (event.target.value) {
                  onAdd(selectedList.lista_ID, event.target.value)
                }
              }}
            >
              <option value="">{text.choose}</option>
              {products.map(product => (
                <option
                  key={product.produto_ID}
                  value={product.produto_ID}
                >
                  {product.nome_comum}
                </option>
              ))}
            </SelectField>
          </div>

          {listProducts.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{text.name}</th>
                    <th>{text.cas}</th>
                    <th>{text.formula}</th>
                    <th>{text.action}</th>
                  </tr>
                </thead>
                <tbody>
                  {listProducts.map((item, index) => {
                    const product = item.produto || item
                    const productId = item.produto_ID || product.produto_ID

                    return (
                      <tr key={productId || index}>
                        <td>
                          <strong>{display(product.nome_comum)}</strong>
                        </td>
                        <td>{display(product.CAS)}</td>
                        <td>{display(product.formula_quimica)}</td>
                        <td>
                          <button
                            type="button"
                            className="text-danger"
                            onClick={() => onRemove(selectedList.lista_ID, productId)}
                          >
                            {text.remove}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title={text.emptyList}
              description={text.emptyListDescription}
            />
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="page-content">
      <PageTitle
        title={text.title}
        description={text.description}
      />

      <form className="panel form-panel" onSubmit={onCreate}>
        <h3>{text.create}</h3>

        <div className="form-grid form-grid-list">
          <Field
            label={text.name}
            value={listForm.nome}
            onChange={event =>
              setListForm({ ...listForm, nome: event.target.value })
            }
            required
            maxLength={150}
            placeholder="Ex.: Produtos do meu laboratório"
          />

          <Field
            label={text.listDescription}
            value={listForm.descricao}
            onChange={event =>
              setListForm({ ...listForm, descricao: event.target.value })
            }
            placeholder={text.listDescription}
          />

          <Field
            label={text.color}
            type="color"
            value={listForm.cor || '#38a968'}
            onChange={event =>
              setListForm({ ...listForm, cor: event.target.value })
            }
          />
        </div>

        <button type="submit" className="button button-primary">
          {text.createButton}
        </button>
      </form>

      <div className="list-grid">
        {lists.map(list => {
          const isEditing = editingId === list.lista_ID

          return (
            <article className="list-card" key={list.lista_ID}>
              <div className="list-card-top">
                <span
                  className="list-color"
                  style={{ background: list.cor || '#38a968' }}
                />

                <div className="list-card-actions">
                  {!isEditing && (
                    <>
                      <button
                        type="button"
                        className="button button-outline"
                        onClick={() => startEditing(list)}
                      >
                        {text.edit}
                      </button>

                      <button
                        type="button"
                        className="icon-button icon-danger"
                        onClick={() => onDelete(list)}
                        title={text.delete}
                      >
                        ×
                      </button>
                    </>
                  )}
                </div>
              </div>

              {isEditing ? (
                <form
                  className="list-edit-form"
                  onSubmit={event => saveEditing(event, list.lista_ID)}
                >
                  <Field
                    label={text.name}
                    value={editForm.nome}
                    onChange={event =>
                      setEditForm({ ...editForm, nome: event.target.value })
                    }
                    required
                    maxLength={150}
                  />

                  <Field
                    label={text.listDescription}
                    value={editForm.descricao}
                    onChange={event =>
                      setEditForm({ ...editForm, descricao: event.target.value })
                    }
                  />

                  <Field
                    label={text.color}
                    type="color"
                    value={editForm.cor}
                    onChange={event =>
                      setEditForm({ ...editForm, cor: event.target.value })
                    }
                  />

                  <div className="list-edit-actions">
                    <button
                      type="submit"
                      className="button button-primary"
                      disabled={saving}
                    >
                      {saving ? 'A guardar...' : text.save}
                    </button>

                    <button
                      type="button"
                      className="button button-outline"
                      onClick={cancelEditing}
                      disabled={saving}
                    >
                      {text.cancel}
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <h3>{list.nome}</h3>
                  <p>{display(list.descricao, text.noDescription)}</p>

                  <div className="list-card-footer">
                    <small>
                      {list.total_produtos ?? 0} {text.products}
                    </small>

                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => onOpen(list)}
                    >
                      {text.open} →
                    </button>
                  </div>
                </>
              )}
            </article>
          )
        })}
      </div>

      {!lists.length && (
        <EmptyState
          title={text.emptyTitle}
          description={text.emptyDescription}
        />
      )}
    </section>
  )
}