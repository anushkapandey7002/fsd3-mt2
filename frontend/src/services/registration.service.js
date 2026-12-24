
const API = import.meta.env.VITE_API_URL;

export const getRegistrations = async () => {
    const res = await fetch(`${API}/registrations`);
    return res.json();
};

export const addRegistration = async (data) => {
    const res = await fetch(`${API}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
};
