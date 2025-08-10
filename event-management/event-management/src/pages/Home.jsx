import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page">
      <h1 id="home-h1">Welcome to Event Manager</h1>
      <p id="home-p">Create and manage your events efficiently</p>
      <Link id='create' to="/create">Create Event</Link>
      <h2>Birthday Events</h2>
      <img className='img' src="../public/imgs/birthday.jpg" alt="image" />
      <h2>Wedding Events</h2>
      <img className='img' src="../public/imgs/wedding.jpg" alt="image" />
      <h2>House Party Events</h2>
      <img className='img' src="../public/imgs/houseparty.jpg" alt="image" />
      <h2>Professional Events</h2>
      <img className='img' src="../public/imgs/professional.jpg" alt="image" />
    </div>
  )
}