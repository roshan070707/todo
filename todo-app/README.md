# Todo App

A simple task app built with React, Vite, and Convex.

## Current Scope

- Demo login with name and email
- Add, edit, complete, and delete tasks
- Tasks are saved in Convex
- Each email sees its own task list
- Responsive dark UI

Note: the current login is a demo login stored in browser localStorage. It is useful for learning and separation by email, but it is not secure authentication.

## Project Structure

```text
todo-app/
  client/
    convex/        Convex schema and task functions
    src/           React app
    package.json   Frontend dependencies and scripts
```

The old Express/Mongo server was removed because this project now uses Convex as the backend and database.

## Requirements

- Node.js
- A Convex project

## Setup

```powershell
cd todo-app/client
npm install
npx convex dev
npm run dev
```

The app runs at:

```text
http://127.0.0.1:5173
```

## Environment

Convex creates `client/.env.local` automatically when you run:

```powershell
npx convex dev
```

Example:

```env
VITE_CONVEX_URL=https://your-deployment.convex.cloud
```

Do not commit `.env.local`.

## Data

Tasks are stored in Convex table:

```text
tasks
```

Fields:

- `ownerEmail`
- `title`
- `description`
- `completed`
- `createdAt`

View data in the Convex dashboard:

```text
https://dashboard.convex.dev/
```

## Scripts

```powershell
npm run dev
npm run build
npm run lint
```

## Before GitHub

Make sure these are not committed:

- `node_modules`
- `dist`
- `.env`
- `.env.local`
