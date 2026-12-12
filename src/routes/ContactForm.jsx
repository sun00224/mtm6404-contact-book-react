import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '../db'

function ContactForm() {
  const params = useParams()
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [ready, setReady] = useState(!params.id)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (params.id) {
      setReady(false)
      setMessage('Loading contact...')

      getDoc(doc(db, 'contacts', params.id))
        .then(document => {
          if (document.exists()) {
            const contact = document.data()

            setFirstName(contact.firstName)
            setLastName(contact.lastName)
            setEmail(contact.email)

            setReady(true)
            setMessage('')
          } else {
            setMessage('Contact not found.')
          }
        })
        .catch(() => {
          setMessage('Could not load this contact.')
        })
    }
  }, [params.id])

  function formHandler(e) {
    e.preventDefault()

    const contact = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim()
    }

    if (!contact.firstName || !contact.lastName || !contact.email) {
      setMessage('Please fill in all fields.')
      return
    }

    setSaving(true)
    setMessage('')

    if (params.id) {
      updateDoc(doc(db, 'contacts', params.id), contact)
        .then(() => {
          navigate(`/contacts/${params.id}`)
        })
        .catch(() => {
          setSaving(false)
          setMessage('Could not save changes.')
        })
    } else {
      addDoc(collection(db, 'contacts'), contact)
        .then(document => {
          navigate(`/contacts/${document.id}`)
        })
        .catch(() => {
          setSaving(false)
          setMessage('Could not add contact.')
        })
    }
  }

  const back = params.id ? `/contacts/${params.id}` : '/'

  return (
    <section>
      <Link className="back" to={back}>
        ‹ Back
      </Link>

      <h1>
        {params.id ? 'Edit contact' : 'New contact'}
      </h1>

      <p className="muted">
        Enter the contact information below.
      </p>

      {message && <p role="status">{message}</p>}

      {ready && (
        <form onSubmit={formHandler}>
          <label htmlFor="firstName">First name</label>

          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            required
          />

          <label htmlFor="lastName">Last name</label>

          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            required
          />

          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <div className="actions">
            <button
              className="primary"
              type="submit"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save contact'}
            </button>

            <Link className="button" to={back}>
              Cancel
            </Link>
          </div>
        </form>
      )}
    </section>
  )
}

export default ContactForm
