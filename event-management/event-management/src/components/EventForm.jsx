import { useState } from 'react'

export default function EventForm({ onSubmit }) {
  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    location: '',
    description: ''
  })

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(eventData)
  }

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <label>
        Event Title:
        <input 
          type="text" 
          name="title" 
          value={eventData.title} 
          onChange={handleChange}
          required
        />
      </label>
      
      <label>
        Date:
        <input 
          type="datetime-local" 
          name="date" 
          value={eventData.date} 
          onChange={handleChange}
          required
        />
      </label>
      
      <label>
        Location:
        <input 
          type="text" 
          name="location" 
          value={eventData.location} 
          onChange={handleChange}
          required
        />
      </label>
      
      <label>
        Description:
        <textarea 
          name="description" 
          value={eventData.description} 
          onChange={handleChange}
          required
        />
      </label>
      
      <button type="submit">Create Event</button>
    </form>
  )
}