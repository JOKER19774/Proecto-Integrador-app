import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

function UsersSection({ users, userCommunity }) {
  const [tableUsers, setTableUsers] = useState(users)
  const [editingId, setEditingId] = useState(null)
  const [draftUser, setDraftUser] = useState(null)

  useEffect(() => {
    setTableUsers(users)
  }, [users])

  const startEdit = (user) => {
    setEditingId(user.id)
    setDraftUser({ ...user })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraftUser(null)
  }

  const saveEdit = () => {
    setTableUsers((previous) =>
      previous.map((user) => (user.id === editingId ? { ...draftUser } : user)),
    )
    setEditingId(null)
    setDraftUser(null)
  }

  const removeUser = (userId) => {
    const confirmed = window.confirm('¿Eliminar este usuario?')
    if (!confirmed) {
      return
    }
    setTableUsers((previous) => previous.filter((user) => user.id !== userId))
    if (editingId === userId) {
      setEditingId(null)
      setDraftUser(null)
    }
  }

  const handleDraftChange = (field, value) => {
    setDraftUser((previous) => ({ ...previous, [field]: value }))
  }

  return (
    <section className="section users-section" id="usuarios">
      <div className="section-header">
        <h2>Usuarios Registrados</h2>
      </div>
      <div className="users-summary">
        <article className="info-card">
          <strong>{userCommunity.totalRegistered}</strong>
          <p>Usuarios registrados</p>
        </article>
        <article className="info-card">
          <strong>{userCommunity.activeToday}</strong>
          <p>Activos hoy</p>
        </article>
        <article className="info-card">
          <strong>{userCommunity.satisfaction}</strong>
          <p>Satisfaccion general</p>
        </article>
      </div>

      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellidos</th>
              <th>Direccion</th>
              <th>Telefono</th>
              <th>Correo</th>
              <th>Username</th>
              <th>Password</th>
              <th>Editar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {tableUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.firstName}
                      onChange={(event) => handleDraftChange('firstName', event.target.value)}
                    />
                  ) : (
                    user.firstName
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.lastName}
                      onChange={(event) => handleDraftChange('lastName', event.target.value)}
                    />
                  ) : (
                    user.lastName
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.address}
                      onChange={(event) => handleDraftChange('address', event.target.value)}
                    />
                  ) : (
                    user.address
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.phone}
                      onChange={(event) => handleDraftChange('phone', event.target.value)}
                    />
                  ) : (
                    user.phone
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.email}
                      onChange={(event) => handleDraftChange('email', event.target.value)}
                    />
                  ) : (
                    user.email
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.username}
                      onChange={(event) => handleDraftChange('username', event.target.value)}
                    />
                  ) : (
                    user.username
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      value={draftUser.password}
                      onChange={(event) => handleDraftChange('password', event.target.value)}
                    />
                  ) : (
                    user.password
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <div className="row-actions">
                      <button type="button" className="btn-edit" onClick={saveEdit}>
                        Guardar
                      </button>
                      <button type="button" className="btn-clear" onClick={cancelEdit}>
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button type="button" className="btn-edit" onClick={() => startEdit(user)}>
                      Editar
                    </button>
                  )}
                </td>
                <td>
                  <button type="button" className="btn-delete" onClick={() => removeUser(user.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

UsersSection.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      firstName: PropTypes.string.isRequired,
      lastName: PropTypes.string.isRequired,
      address: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      username: PropTypes.string.isRequired,
      password: PropTypes.string.isRequired,
    }),
  ).isRequired,
  userCommunity: PropTypes.shape({
    totalRegistered: PropTypes.number.isRequired,
    activeToday: PropTypes.number.isRequired,
    satisfaction: PropTypes.string.isRequired,
  }).isRequired,
}

export default UsersSection
