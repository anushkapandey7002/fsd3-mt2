
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/events" element={<Events />} />
                <Route path="/registrations" element={<Registrations />} />
            </Routes>

            <footer>
                <p>Name: Anushka Pandey</p>
                <p>Roll No.: 2500320100264</p>
                <p>Branch: Computer Science Engineering</p>
            </footer>
        </>
    );
}

export default App;
