import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, query, onSnapshot } from 'firebase/firestore'
import { db } from '../db'

function Contacts() {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'contacts'))

    const unsubscribe = onSnapshot(q, snapshot => {
      const data = []

      snapshot.forEach(document => {
        data.push({
          id: document.id,
          ...document.data()
        })
      })

      data.sort((a, b) => {
        if (a.lastName.toLowerCase() < b.lastName.toLowerCase()) {
          return -1
        } else if (a.lastName.toLowerCase() > b.lastName.toLowerCase()) {
          return 1
        }

        return 0
      })

      setContacts(data)
      setLoading(false)
      setError('')
    }, () => {
      setError('Could not load contacts.')
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const results = contacts.filter(contact => {
    const name = `${contact.firstName} ${contact.lastName}`.toLowerCase()

    return name.includes(search.toLowerCase())
  })

  return (
    <section>
      <h1>All contacts</h1>

      <p className="muted">
        {contacts.length} contacts
      </p>

      <label htmlFor="search">Search contacts</label>

      <input
        id="search"
        type="search"
        placeholder="Search by name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p>Loading contacts...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && results.length === 0 && (
        <p>No contacts found.</p>
      )}

      <ul className="contact-list">
        {results.map(contact => (
          <li key={contact.id}>
            <Link
              className="contact-row"
              to={`/contacts/${contact.id}`}
            >
              <span className="avatar" aria-hidden="true">
                {contact.firstName[0]}
                {contact.lastName[0]}
              </span>

              <div className="contact-info">
                <strong>
                  {contact.firstName} {contact.lastName}
                </strong>

                <span className="muted">
                  {contact.email}
                </span>
              </div>

              <span className="arrow" aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contacts
