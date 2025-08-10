import { format } from 'date-fns'

export default function EventCard({ event }) {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>📅 {format(new Date(event.date), 'MMM dd, yyyy h:mm a')}</p>
      <p>📍 {event.location}</p>
      <p>{event.description}</p>
    </div>
  )
}