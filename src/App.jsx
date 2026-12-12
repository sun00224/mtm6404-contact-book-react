import { Link, Outlet } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <Link className="brand" to="/">
          CONTACT <span>BOOK</span>
        </Link>

        <Link className="button primary" to="/contacts/new">
          + New contact
        </Link>
      </header>

      <main className="panel">
        <Outlet />
      </main>

      <footer className="footer">
        Contact Book
      </footer>
    </div>
  )
}

export default App
