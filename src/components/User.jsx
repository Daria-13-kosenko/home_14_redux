import React from 'react'
import { connect } from 'react-redux'

function User({ name, status }) {
  return (
    <section className="user-info">
      <h2>User info</h2>
      <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Status:</strong> {status}
      </p>
    </section>
  )
}
const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
})

export default connect(mapStateToProps)(User)
