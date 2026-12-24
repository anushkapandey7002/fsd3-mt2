
import { useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import { getEvents, deleteEvent } from "../services/event.service";

function Events() {
    const [events, setEvents] = useState([]);

    const loadEvents = async () => {
        const data = await getEvents();
        setEvents(Array.isArray(data) ? data : []);
    };

    useEffect(() => {
        loadEvents();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Delete this event?")) {
            await deleteEvent(id);
            loadEvents();
        }
    };

    return (
        <div className="container">
            <h1>Manage Events</h1>
            <EventForm onAdded={loadEvents} />
            <EventList events={events} onDelete={handleDelete} />
        </div>
    );
}

export default Events;
