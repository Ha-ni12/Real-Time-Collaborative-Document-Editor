# Real-Time Collaborative Document Editor

A full-stack web application for creating, storing, and collaboratively editing
documents in real time.

- **Backend:** PHP + MySQL (user authentication and document persistence)
- **Real-time layer:** Node.js + Express + Socket.IO (live multi-user document editing)
- **Frontend:** HTML / CSS / vanilla JavaScript (SPA-style login/signup flow)

---

## Features

- **User accounts** — sign-up and login (passwords hashed with **bcrypt**).
- **Document management** — create, load, list, update, and download documents.
- **Real-time collaboration** — multiple users editing the same document; changes
  are broadcast live to all connected clients via WebSockets.
- **Version history model** — the schema supports tracking edits across versions.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | HTML, CSS, JavaScript               |
| Backend API | PHP (PDO/mysqli with prepared statements) |
| Database    | MySQL (`rcproject` schema)          |
| Real-time   | Node.js, Express, Socket.IO         |

---

## Project Structure

```
Real-Time-Collaborative-Document-Editor/
├── index.html              # Landing page (sign up / log in)
├── script.js / style.css   # Landing page logic & styling
├── collaboration.html      # Editor view
├── collaboration.js/css    # Editor logic & styling
├── db/
│   └── rcproject.sql       # Database schema (users, documents, versions)
├── php/
│   ├── db.php              # MySQL connection
│   ├── signup.php          # Create account
│   ├── login.php           # Authenticate user
│   ├── create_document.php # New document
│   ├── get_document.php    # Load a document
│   ├── get_document_list.php
│   └── update_document.php # Save changes
└── websocket-server/
    ├── server.js           # Socket.IO real-time server
    └── package.json        # Node dependencies
```

---

## Setup & Run

### 1. Database

Import `db/rcproject.sql` into MySQL (e.g. via phpMyAdmin/XAMPP):

```sql
CREATE DATABASE rcproject;
-- then import the tables from db/rcproject.sql
```

Update `php/db.php` with your MySQL credentials (defaults are XAMPP
`root` / empty password).

### 2. PHP backend

Serve the project root through a PHP-enabled web server (e.g. Apache in XAMPP)
and open `index.html`.

### 3. Real-time WebSocket server

```bash
cd websocket-server
npm install
node server.js
```

The server listens on `http://localhost:3000`.

### 4. Run the tests

```bash
cd websocket-server
npm install
npm test
```

The Socket.IO server ships with an automated test suite (Node's built-in test
runner) that verifies the `/` and `/health` endpoints plus real-time
broadcast behavior between two clients.

---

## Docker (one-command setup)

With Docker installed, bring the whole stack up (MySQL + PHP/Apache + Node):

```bash
docker compose up --build
```

- Web app: http://localhost:8080
- Socket.IO server: ws://localhost:3000
- MySQL: localhost:3306 (db `rcproject`, user `root`, password `root`)

MySQL is seeded automatically from `db/rcproject.sql` on first start.
The database connection in `php/db.php` is configurable via environment
variables (`MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`),
so the same code runs under XAMPP and inside containers.

---

## Security Notes

- Passwords are stored using `password_hash()` (bcrypt).
- All SQL queries use **prepared statements** to prevent SQL injection.
- The Socket.IO CORS origin is set to `*` and the PHP database uses default local
  XAMPP credentials — **harden these before deploying publicly.**