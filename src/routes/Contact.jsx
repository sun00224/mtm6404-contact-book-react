import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../db'

function Contact() {
  const params = useParams()
  const navigate = useNavigate()

  const [contact, setContact] = useState(null)
  const [message, setMessage] = useState('Loading contact...')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setContact(null)
    setMessage('Loading contact...')

    getDoc(doc(db, 'contacts', params.id))
      .then(document => {
        if (document.exists()) {
          setContact(document.data())
          setMessage('')
        } else {
          setMessage('Contact not found.')
        }
      })
      .catch(() => {
        setMessage('Could not load this contact.')
      })
  }, [params.id])

  function deleteHandler() {
    if (window.confirm('Delete this contact?')) {
      setDeleting(true)

      deleteDoc(doc(db, 'contacts', params.id))
        .then(() => navigate('/'))
        .catch(() => {
          setDeleting(false)
          setMessage('Could not delete this contact.')
        })
    }
  }

  return (
    <section>
      <Link className="back" to="/">
        ‹ All contacts
      </Link>

      {message && <p role="status">{message}</p>}

      {contact && (
        <div>
          <div className="profile">
            <span className="avatar large" aria-hidden="true">
              {contact.firstName[0]}
              {contact.lastName[0]}
            </span>

            <h1>
              {contact.firstName} {contact.lastName}
            </h1>
          </div>

          <dl className="details">
            <dt>First name</dt>
            <dd>{contact.firstName}</dd>

            <dt>Last name</dt>
            <dd>{contact.lastName}</dd>

            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
          </dl>

          <div className="actions">
            <Link
              className="button primary"
              to={`/contacts/${params.id}/edit`}
            >
              Edit contact
            </Link>

            <button
              className="danger"
              onClick={deleteHandler}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete contact'}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Contact
