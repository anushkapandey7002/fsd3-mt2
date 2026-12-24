
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Campus Event System</h2>
            <div>
                <Link to="/">Dashboard</Link>
                <Link to="/events">Manage Events</Link>
                <Link to="/registrations">Registrations</Link>
            </div>
        </nav>
    );
}

export default Navbar;
