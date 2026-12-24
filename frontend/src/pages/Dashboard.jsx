
import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

function Dashboard() {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const eventData = await getEvents();
                const registrationData = await getRegistrations();

                setEvents(Array.isArray(eventData) ? eventData : []);
                setRegistrations(
                    Array.isArray(registrationData) ? registrationData : []
                );
            } catch (error) {
                console.log(error);
            }
        };

        loadData();
    }, []);

    return (
        <div className="container">
            <h1>Campus Event Dashboard</h1>

            <div className="dashboard">
                <div className="stat-card">
                    <h2>{events.length}</h2>
                    <p>Total Events</p>
                </div>

                <div className="stat-card">
                    <h2>{registrations.length}</h2>
                    <p>Total Registrations</p>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
