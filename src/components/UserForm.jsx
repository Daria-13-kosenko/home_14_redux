import React, { useState } from 'react'
import { connect } from 'react-redux'
import { setUserInfo } from '../redux/action'

function UserForm({ setUserInfo }) {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || !status.trim()) return

    setUserInfo(name, status)

    setName('')
    setStatus('')
  }

  return (
    <section>
      <h2>Change user info</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter new name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter new status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button type="submit">Save</button>
      </form>
    </section>
  )
}

export default connect(null, { setUserInfo })(UserForm)
