# fsd3-mt2
FSD Mid-Term 2 Practical

https://campus-event-backend-s6l8.onrender.com

https://fsd3-mt2-xl06.onrender.com

# Campus Event Registration System

## Project Overview
The Campus Event Registration System is a full-stack web application that allows students to view and register for college events. Administrators can manage events and view student registrations.

## Technologies Used
- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Deployment:** Render

## Features
- Dashboard displaying total events and registrations.
- Add, view, and delete events.
- Student registration for available events.
- View all student registrations with event details.
- Prevent duplicate registrations for the same event.
- Validate event availability and required fields.
- Frontend and backend integration using REST APIs.

## Project Structure
```text
fsd3-mt2/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/anushkapandey7002/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file and configure:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Start the backend:
```bash
npm start
```

### 3. Frontend Setup
Open another terminal:
```bash
cd frontend
npm install
```
Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend:
```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Add an event |
| GET | `/api/events` | Get all events |
| DELETE | `/api/events/:id` | Delete an event |
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | Get all registrations |

## Deployment

- **Frontend:** https://fsd3-mt2-xl06.onrender.com
- **Backend:** https://campus-event-backend-s6l8.onrender.com

## Student Details

- **Name:** Anushka Pandey
- **Roll No:** 2500320100264
- **Section:** CSE 14
