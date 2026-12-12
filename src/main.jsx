import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Contacts from './routes/Contacts'
import Contact from './routes/Contact'
import ContactForm from './routes/ContactForm'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Contacts /> },
      { path: '/contacts/new', element: <ContactForm key="new" /> },
      { path: '/contacts/:id', element: <Contact /> },
      { path: '/contacts/:id/edit', element: <ContactForm key="edit" /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
