
import { useState } from "react";
import { addEvent } from "../services/event.service";

function EventForm({ onAdded }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "Workshop",
        venue: "",
        eventDate: "",
        maxParticipants: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const result = await addEvent({
                ...form,
                maxParticipants: Number(form.maxParticipants)
            });

            if (result.message) {
                alert(result.message);
                return;
            }

            alert("Event added successfully!");

            setForm({
                title: "",
                description: "",
                category: "Workshop",
                venue: "",
                eventDate: "",
                maxParticipants: ""
            });

            onAdded();
        } catch (error) {
            alert("Unable to add event");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <h3>Add New Event</h3>

            <input placeholder="Event Title" required
                value={form.title}
                onChange={e => setForm({...form, title: e.target.value})} />

            <textarea placeholder="Description" required
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})} />

            <select value={form.category}
                onChange={e => setForm({...form, category: e.target.value})}>
                <option>Workshop</option>
                <option>Seminar</option>
                <option>Hackathon</option>
                <option>Competition</option>
            </select>

            <input placeholder="Venue" required
                value={form.venue}
                onChange={e => setForm({...form, venue: e.target.value})} />

            <input type="date" required
                value={form.eventDate}
                onChange={e => setForm({...form, eventDate: e.target.value})} />

            <input type="number" placeholder="Maximum Participants"
                min="1" required
                value={form.maxParticipants}
                onChange={e => setForm({...form, maxParticipants: e.target.value})} />

            <button type="submit">Add Event</button>
        </form>
    );
}

export default EventForm;
