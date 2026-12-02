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

## REST API

The API server is in the [server folder](./server).

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | [`/api/todos`](http://localhost:8000/api/todos) | Retrieves todos (currently limited to one row). |
| GET | [`/api/todos/priority`](http://localhost:8000/api/todos/priority) | Retrieves todos whose priority is 1. |

## Learning exercise: path parameters

Next, practice adding an endpoint that retrieves one todo by its ID:

```text
GET /api/todos/:id
```

Here, `:id` is a path parameter. For example, a request to `/api/todos/42` supplies `42` as the ID. This differs from a query parameter, which would look like `/api/todos?id=42`.

Work through it in small steps:

1. Add a row to the API table for `GET /api/todos/:id`.
2. In `server/server.ts`, identify and read the ID from the requested URL.
3. Query Supabase for that todo ID and return the todo as JSON.
4. Add a test that requests an ID and checks the response.

The endpoint is an exercise and has not been implemented yet.
