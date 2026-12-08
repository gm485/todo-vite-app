# Todo-vite-app

## Running the application

Install dependencies on the first checkout:

```sh
npm install
```

Start the frontend and API in separate terminals:

```sh
npm run dev     # frontend on port 5173
npm run server  # API on port 8000
```

The API server reads its Supabase connection settings from `.env.local`.

## Database relationship

The app uses Supabase tables named `todos` and `categories`. The database was extended with a `categories` table, and the existing `todos` table now has a `categories_id` column. A foreign key connects `todos.categories_id` to `categories.id`.

This is a one-to-many relationship: a todo can reference a category, and several todos can reference the same category. To categorize a todo, set its `categories_id` to the `id` of an existing row in `categories`. The category rows and relationship were set up in Supabase; this repository does not include a database migration for those changes.

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | [`/api/todos`](http://localhost:8000/api/todos) | Retrieves todos (currently limited to one row). |
| GET | [`/api/todos/priority`](http://localhost:8000/api/todos/priority) | Retrieves todos whose priority is 1. |
| GET | [`/api/todos/:id`](http://localhost:8000/api/todos/1) | Retrieves the todo matching the ID. For example, `/api/todos/1`. |

The single-todo endpoint reads the ID from the path and queries the `todos` table. Responses use a `todos` array, so a request for one ID returns an array with that todo (or an empty array if no row matches).

## Frontend routes

| Route | Page |
| --- | --- |
| `/` | Todo list |
| `/priority` | Priority todos |
| `/todos/:id` | A single todo, loaded from `GET /api/todos/:id` |

For example, visit `http://localhost:5173/todos/1` to load the todo with ID `1`. The page reads the ID from the route and uses `src/lib/api/loadTodoId.js` to fetch it from the API.

## Path parameters and query parameters

In `/api/todos/1`, `1` is a path parameter: it is part of the URL path and identifies the todo. A query parameter is passed after `?`, for example `/api/todos?priority=1`; query parameters are available from the URL's search parameters.
