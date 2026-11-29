# Blog Management System

A lightweight Node.js blog management app built with **Express**, **EJS**, **cookie-parser**, and local **JSON file storage**.

## Features

- Cookie-based authentication (`httpOnly`, `sameSite: "lax"`)
- Protected dashboard and blog routes via `authMiddleware`
- Full Blog CRUD (list, create, edit, delete)
- Server-rendered EJS views with shared header/footer partials and responsive CSS

## Project Structure

```text
├── app.js                  # Express setup, middleware, routes, and 404 handler
├── controllers/            # Auth and blog CRUD handlers
├── middleware/             # Cookie-based route protection
├── routes/                 # Auth (/) and blog (/blogs) route definitions
├── views/                  # EJS templates (auth, dashboard, blogs, partials)
├── public/                 # Static CSS and client-side JS
└── data/                   # JSON persistence (users.json, blogs.json)
```

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server (or run `npm run dev` for watch mode):

   ```bash
   npm start
   ```

3. Open http://localhost:3000/signup in your browser.

## Routes

| Method | Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` / `POST` | `/signup` | Public | Register a new user |
| `GET` / `POST` | `/signin` | Public | Authenticate and set `userId` cookie |
| `GET` | `/logout` | Public | Clear `userId` cookie |
| `GET` | `/dashboard` | Protected | Dashboard landing page |
| `GET` | `/blogs` | Protected | View all blogs |
| `GET` / `POST` | `/blogs/add` | Protected | Create a new blog post |
| `GET` / `POST` | `/blogs/edit/:id` | Protected | Edit an existing blog post |
| `GET` | `/blogs/delete/:id` | Protected | Delete a blog post |

## Notes

This is a learning project: passwords are stored in plain text in `data/users.json`, and persistence uses synchronous JSON file I/O. For production, use password hashing (`bcrypt`/`argon2`), signed sessions or JWTs, CSRF protection, and a database.
