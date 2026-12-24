
function EventList({ events, onDelete }) {
    return (
        <div>
            <h3>All Events</h3>

            {events.length === 0 && <p>No events available.</p>}

            {events.map(event => (
                <div className="event-card" key={event._id}>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    <p>Category: {event.category}</p>
                    <p>Venue: {event.venue}</p>
                    <p>Date: {new Date(event.eventDate).toLocaleDateString()}</p>
                    <p>Maximum Participants: {event.maxParticipants}</p>

                    <button className="delete-btn"
                        onClick={() => onDelete(event._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default EventList;
