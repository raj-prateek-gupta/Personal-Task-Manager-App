# Daymark — Personal Task Manager UI

A responsive React + Vite frontend for the Personal Task Manager API.

## Features
- Register and sign in using the existing `/auth/register` and `/auth/login` endpoints.
- Store the returned JWT in browser local storage and send it as a Bearer token for task requests.
- View tasks, search by title/description, filter by status and priority, and sort by due date.
- Create, edit, complete/reopen, and delete tasks.
- Summary cards for total, pending, completed, overdue tasks.
- Responsive dashboard and authentication screens.

## Run locally

1. Start your API (default `http://localhost:5000`).
2. In this directory, create an environment file:

   ```bash
   cp .env.example .env
   ```

3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

If your API is hosted elsewhere, set `VITE_API_URL` to its base URL in `.env` and restart Vite.

## Important backend update fix

The uploaded API currently has a mismatch: `validators/task.validator.js` validates `title`, `description`, `priority`, `dueDate`, `status`, while `controllers/task.controller.js` reads `newTitle`, `newDescription`, `newPriority`, `newDueDate`, `newStatus`. Also, the update validator currently requires title, priority and dueDate, which prevents partial updates.

Replace the `updatetaskSchema` in `validators/task.validator.js` with:

```js
const updatetaskSchema = joi.object({
    newTitle: joi.string().min(3).max(100),
    newDescription: joi.string().allow(''),
    newPriority: joi.string().valid('low', 'medium', 'high'),
    newDueDate: joi.date().iso(),
    newStatus: joi.string().valid('pending', 'completed'),
}).min(1);
```

Keep your existing `createTaskSchema` unchanged. This aligns the API validator with the controller and the UI's update payload.

## Deployment

Build the frontend:

```bash
npm run build
```

The production output is in `dist/`.

### Vercel
- Import this frontend directory as a separate Vercel project.
- Framework preset: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- Add environment variable `VITE_API_URL` with your deployed backend base URL (for example, `https://your-api-domain.com`, without a trailing slash).

### Backend requirements
- Deploy the Express API separately and set its `PORT`/database/JWT environment variables on the hosting provider.
- Configure CORS in `app.js` to allow your deployed frontend origin rather than relying on an unrestricted `app.use(cors())` in production.
- Ensure the backend is served over HTTPS.

## Notes
- The JWT is stored in `localStorage` for this learning project. For a production application, consider secure, HttpOnly cookie-based authentication and CSRF protection.
- Do not commit `.env` files or production secrets.
