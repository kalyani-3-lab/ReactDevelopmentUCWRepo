import { useNavigate } from 'react-router-dom'
import EventForm from '../components/EventForm'

export default function CreateEvent() {
  const navigate = useNavigate()

  const handleCreate = (newEvent) => {
    // In real app: API call here
    const events = JSON.parse(localStorage.getItem('events')) || []
    events.push({ ...newEvent, id: Date.now() })
    localStorage.setItem('events', JSON.stringify(events))
    navigate('/dashboard')
  }

  return (
    <div className="page">
      <h1>Create New Event</h1>
      <EventForm onSubmit={handleCreate} />
    </div>
  )
}