import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/create">Create Event</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </header>
  )
}