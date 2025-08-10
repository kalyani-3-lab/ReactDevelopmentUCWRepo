import { useEffect, useState } from 'react'
import EventList from '../components/EventList'

export default function Dashboard() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem('events')) || []
    setEvents(storedEvents)
  }, [])

  return (
    <div className="page">
      <h1>Your Events</h1>
      {events.length > 0 ? (
        <EventList events={events} />
      ) : (
        <p>No events found. Create your first event!</p>
      )}
    </div>
  )
}