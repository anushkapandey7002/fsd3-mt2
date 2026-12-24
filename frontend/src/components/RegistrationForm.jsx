
import { useState } from "react";
import { addRegistration } from "../services/registration.service";

function RegistrationForm({ events, onAdded }) {
    const [form, setForm] = useState({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const result = await addRegistration(form);

            if (result.message) {
                alert(result.message);
                return;
            }

            alert("Registration successful!");

            setForm({
                studentName: "",
                rollNumber: "",
                email: "",
                department: "",
                eventId: ""
            });

            onAdded();
        } catch (error) {
            alert("Registration failed");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <h3>Student Registration</h3>

            <input placeholder="Student Name" required
                value={form.studentName}
                onChange={e => setForm({...form, studentName: e.target.value})} />

            <input placeholder="Roll Number" required
                value={form.rollNumber}
                onChange={e => setForm({...form, rollNumber: e.target.value})} />

            <input type="email" placeholder="Email" required
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})} />

            <input placeholder="Department" required
                value={form.department}
                onChange={e => setForm({...form, department: e.target.value})} />

            <select required value={form.eventId}
                onChange={e => setForm({...form, eventId: e.target.value})}>
                <option value="">Select Event</option>
                {events.map(event => (
                    <option key={event._id} value={event._id}>
                        {event.title}
                    </option>
                ))}
            </select>

            <button type="submit" disabled={events.length === 0}>
                Register
            </button>
        </form>
    );
}

export default RegistrationForm;
