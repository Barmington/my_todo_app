# My Todo App

My Todo App is a full-stack task manager built with React, Express and PostgreSQL. Users can register, sign in and add tasks to a personal list. The server uses the signed-in user's ID to retrieve their tasks, newest first.

The app is in development. See [Known issues](#known-issues) for the current limits on editing, deleting and marking tasks complete.

## How it works

- The **client** uses React, React Router and the Context API for navigation and shared state. Vite runs the development server.
- The **API** uses Node.js and Express. Registration hashes passwords with bcrypt. Login creates a session and sends an HTTP-only cookie named `sid`.
- **PostgreSQL** stores accounts, tasks and sessions. The API uses `pg` for database queries and `connect-pg-simple` for session storage. Task ownership comes from the session, so clients only need to send a description when creating a task.

## Run locally

Use Node.js 22.12 or newer in the Node 22 series, npm and a running PostgreSQL server. The commands below use PostgreSQL's `createdb` and `psql` tools. Start in the project root, alongside `client/` and `server/`.

### 1. Install dependencies

```bash
npm ci --prefix server
npm ci --prefix client
```

### 2. Create the database

Run these commands with a PostgreSQL role that can create databases. Replace `postgres` if your local role has a different name.

```bash
createdb -h localhost -U postgres my_todo_app
psql -h localhost -U postgres -d my_todo_app
```

The project has no migration script. For an empty database, run this starter schema in the SQL prompt. It matches the columns used by the Express routes.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  firstname TEXT NOT NULL,
  lastname TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);

CREATE TABLE todo (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  description TEXT NOT NULL
);

CREATE INDEX todo_user_id_id_idx ON todo (user_id, id DESC);
```

Enter `\q` to exit psql. The session store creates `user_sessions` automatically, so the configured database role needs permission to create that table.

### 3. Configure the server

Create or update `server/.env` with your local settings. Replace both placeholders and keep this file out of version control.

```dotenv
PORT=8000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=my_todo_app
DB_USER=postgres
DB_PASSWORD=replace_with_your_database_password
SESSION_SECRET=replace_with_a_random_secret
```

Generate a value for `SESSION_SECRET` by running the following command and copying its output.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

### 4. Start both services

In one terminal, start the API with nodemon.

```bash
cd server
npm start
```

Check for `PostgreSQL connected successfully`. In a second terminal, start the client from the project root.

```bash
cd client
npm run dev -- --port 5173 --strictPort
```

Open [http://localhost:5173](http://localhost:5173). The client calls `http://localhost:8000` directly, and Express allows requests from `http://localhost:5173`. Use these exact hostnames and ports for local development.

## Try it out

1. Open [Register](http://localhost:5173/register) and enter your first name, last name, username, email and password.
2. [Log in](http://localhost:5173/login) with your **username** and password.
3. Open the [new task form](http://localhost:5173/form), enter “Review tomorrow's schedule” and submit.
4. Refresh [your task list](http://localhost:5173/todo). The saved task should still appear.
5. Log out and sign in with a second account to check that the first account's task stays private.

## API reference

Send JSON request bodies with `Content-Type: application/json`. Browser requests from the client must use `credentials: 'include'` to receive and send the session cookie.

| Method | Path                 | Request or result                                                                                                |
| ------ | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/auth/register` | Accepts `firstname`, `lastname`, `username`, `email` and `password`. Returns 201 or 409 for a duplicate account. |
| POST   | `/api/auth/login`    | Accepts `username` and `password`. Returns the user and sets `sid`.                                              |
| GET    | `/api/auth/me`       | Returns the signed-in user's profile.                                                                            |
| POST   | `/api/auth/logout`   | Destroys the session and clears `sid`.                                                                           |
| GET    | `/api/todo`          | Returns the current user's tasks in `todos`.                                                                     |
| POST   | `/api/todo`          | Accepts `description`. Returns 201 with the new task in `activity`.                                              |
| PUT    | `/api/todo/:id`      | Intended to update `description`. See the SQL issue below.                                                       |
| DELETE | `/api/todo/:id`      | Deletes a task owned by the current user. Returns 404 if no matching task exists.                                |

All task endpoints and `GET /api/auth/me` require a session. For example, run this in the browser console while signed in on the client to inspect your saved tasks.

```js
const response = await fetch('http://localhost:8000/api/todo', {
  credentials: 'include',
});
console.log(response.status, await response.json());
```

## Known issues

- **Editing and details** — `Update.jsx` and `TodoDetails.jsx` call `/todos/:id`. Express mounts the task router at `/api/todo` and has no single-task GET endpoint. The update query in `server/routes/crudRoute.js` also has an extra comma after `SET description = $1`.
- **Deleting** — The DELETE request in `client/src/coponent/Todo.jsx` omits `credentials: 'include'`. This can cause a 401 response even after login.
- **Completion** — The checkbox changes React state only. Refreshing the page loses the completion status.
