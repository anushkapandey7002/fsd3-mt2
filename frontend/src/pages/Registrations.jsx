
import { useEffect, useState } from "react";
import RegistrationForm from "../components/RegistrationForm";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

function Registrations() {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);

    const loadData = async () => {
        const eventData = await getEvents();
        const registrationData = await getRegistrations();

        setEvents(Array.isArray(eventData) ? eventData : []);
        setRegistrations(
            Array.isArray(registrationData) ? registrationData : []
        );
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="container">
            <h1>Student Registrations</h1>

            <RegistrationForm events={events} onAdded={loadData} />

            <h2>All Registered Students</h2>

            {registrations.map(reg => (
                <div className="event-card" key={reg._id}>
                    <h3>{reg.studentName}</h3>
                    <p>Roll Number: {reg.rollNumber}</p>
                    <p>Email: {reg.email}</p>
                    <p>Department: {reg.department}</p>
                    <p>Event: {reg.eventId?.title || "Event unavailable"}</p>
                </div>
            ))}

            {registrations.length === 0 && <p>No registrations yet.</p>}
        </div>
    );
}

export default Registrations;
