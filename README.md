# User Management System

A full-stack **User Management System** built as a backend-development internship
project at DecodeLabs. It demonstrates REST API design, request validation,
proper HTTP status codes, JSON response conventions, and frontend-backend
integration using the MERN-style stack (minus MongoDB — this project uses a
local JSON file as its data store, by design, to keep the focus on API
fundamentals).

---

## Project Overview

The application lets a user:

- View all registered users in a responsive card layout
- Search users by name and sort them alphabetically
- Add a new user through a validated form
- See real-time feedback for loading, empty, and error states

The backend is a modular Express REST API that validates every request,
returns a consistent JSON response envelope, and persists data to a local
`users.json` file. The frontend is a React (Vite) single-page app styled
with Tailwind CSS that consumes the API through a dedicated Axios service
layer.

---

## Features

**Backend**
- RESTful endpoints: `GET /users`, `POST /users`
- Modular architecture — routes, controllers, middleware, and utilities are
  fully separated
- Centralized request validation middleware with field-level error messages
- Centralized error handling middleware + 404 handler
- Consistent JSON response format across all endpoints
- Duplicate-email protection
- Search (`?search=`) and sort (`?sort=asc|desc`) query support on `GET /users`

**Frontend**
- Clean, professional UI built with Tailwind CSS (custom design tokens —
  no default theme)
- Responsive card grid for the user list, fully mobile-friendly
- Add User form with client-side validation mirrored to the server rules
- Loading spinner, empty state, and error state components
- Toast notifications on successful submission
- Live user count shown in the navbar
- Search-by-name and alphabetical sort controls

---

## Tech Stack

| Layer     | Technology                        |
|-----------|------------------------------------|
| Frontend  | React (Vite), Tailwind CSS, Axios  |
| Backend   | Node.js, Express.js                |
| Database  | Local JSON file (`server/data/users.json`) |

---

## Folder Structure

```
user-management-system/
│
├── client/                      # React (Vite) frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddUserForm.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── UserCard.jsx
│   │   │   └── UserList.jsx
│   │   ├── pages/
│   │   │   ├── AddUser.jsx
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── .env.example
│
├── server/                      # Express backend
│   ├── controllers/
│   │   └── userController.js
│   ├── data/
│   │   └── users.json
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateUser.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateId.js
│   │   ├── response.js
│   │   └── userStore.js
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Installation

Clone the repository, then install dependencies for both the client and
server.

```bash
git clone <your-repo-url>
cd user-management-system
```

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd ../client
npm install
```

---

## How to Run

Run the backend and frontend in two separate terminals.

**Terminal 1 — Backend**

```bash
cd server
npm start
```

The API will run at `http://localhost:5000`.

**Terminal 2 — Frontend**

```bash
cd client
npm run dev
```

The app will run at `http://localhost:5173`.

> The frontend reads the API base URL from `VITE_API_URL` (see
> `client/.env.example`). It defaults to `http://localhost:5000` if not set.

---

## API Endpoints

### `GET /users`

Returns all users. Supports optional query parameters:

| Param    | Description                          | Example            |
|----------|---------------------------------------|---------------------|
| `search` | Case-insensitive filter by name       | `/users?search=an`  |
| `sort`   | `asc` or `desc`, sorts by name        | `/users?sort=asc`   |

**Success response — `200 OK`**
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": {
    "users": [
      { "id": "a1b2c3", "name": "Ananya Sharma", "email": "ananya.sharma@example.com", "age": 24, "city": "Bengaluru" }
    ],
    "count": 1
  }
}
```

### `POST /users`

Creates a new user.

**Request body**
```json
{
  "name": "Ananya Sharma",
  "email": "ananya.sharma@example.com",
  "age": 24,
  "city": "Bengaluru"
}
```

**Validation rules**

| Field | Rule                                  |
|-------|-----------------------------------------|
| name  | Required, minimum 3 characters          |
| email | Required, must be a valid email, unique |
| age   | Required, whole number between 18–80    |
| city  | Required                                |

**Success response — `201 Created`**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": { "id": "f3a9c1", "name": "Ananya Sharma", "email": "ananya.sharma@example.com", "age": 24, "city": "Bengaluru" }
}
```

**Validation error — `400 Bad Request`**
```json
{
  "success": false,
  "message": "Validation Failed",
  "errors": ["Name must be at least 3 characters long.", "Email must be a valid email address."]
}
```

**Not found — `404 Not Found`**
```json
{ "success": false, "message": "Resource not found" }
```

**Server error — `500 Internal Server Error`**
```json
{ "success": false, "message": "Internal Server Error" }
```

---

## Future Improvements

- Add `PUT /users/:id` and `DELETE /users/:id` for full CRUD support
- Pagination for large user lists
- Replace the JSON file store with a real database (MongoDB/PostgreSQL)
- Authentication and role-based access control
- Automated tests (Jest/Supertest for the API, React Testing Library for the UI)
- Dockerize both services for one-command startup

---

## Screenshots

_Add screenshots of the Home page and Add User page here before submitting._

| Home | Add User |
|------|----------|
| ![Home screenshot placeholder](./docs/home-screenshot.png) | ![Add User screenshot placeholder](./docs/add-user-screenshot.png) |
