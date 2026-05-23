# Server - Todo App Backend

Node.js + Express + MongoDB backend for the Todo App.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection (if different):
```
MONGODB_URI=mongodb://localhost:27017/todo-app
PORT=5000
NODE_ENV=development
```

## Running the Server

Development mode (with auto-restart on file changes):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

All endpoints return JSON responses with this structure:
```javascript
{
  success: boolean,
  message: string,
  data: object or array
}
```

### Tasks

- **GET /api/tasks** - Get all tasks
- **GET /api/tasks/:id** - Get single task
- **POST /api/tasks** - Create new task
- **PUT /api/tasks/:id** - Update task
- **DELETE /api/tasks/:id** - Delete task

### Health Check

- **GET /api/health** - Check if server is running

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| MONGODB_URI | mongodb://localhost:27017/todo-app | MongoDB connection string |
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment (development/production) |

## File Structure

```
server/
├── models/
│   └── Task.js         # MongoDB schema
├── routes/
│   └── tasks.js        # API endpoints
├── server.js           # Main server file
├── package.json
├── .env                # Environment variables (git ignored)
├── .env.example        # Template for .env
└── README.md           # This file
```

## Troubleshooting

- **MongoDB connection error**: Ensure MongoDB is running and URI is correct
- **Port already in use**: Change PORT in .env
- **CORS errors**: Check that frontend URL is in CORS whitelist

## Built with

- Node.js
- Express.js
- MongoDB
- Mongoose
