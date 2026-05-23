# 📝 Modern Todo App - Full Stack

A modern, beginner-friendly full-stack todo application built with React, Vite, Express.js, and MongoDB.

## 🎯 Features

- ✅ **Add Tasks** - Quickly add new tasks with an intuitive input form
- ✏️ **Edit Tasks** - Click the edit icon to modify existing tasks
- ✓ **Mark Complete** - Use checkboxes to mark tasks as done
- 🗑️ **Delete Tasks** - Remove tasks you no longer need
- 📊 **Progress Tracking** - See how many tasks you've completed
- 🌙 **Dark Modern UI** - Beautiful dark theme with responsive design
- ⚡ **Real-time Updates** - Instant feedback on all operations
- 📱 **Fully Responsive** - Works great on desktop, tablet, and mobile

## 🏗️ Project Structure

```
todo-app/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx         # Main app component
│   │   ├── App.css         # App styles (dark theme)
│   │   ├── index.css       # Global styles
│   │   ├── main.jsx        # Entry point
│   │   └── services/
│   │       └── taskService.js  # API communication
│   └── package.json
│
└── server/                 # Node.js + Express backend
    ├── routes/
    │   └── tasks.js        # API endpoints for tasks
    ├── models/
    │   └── Task.js         # MongoDB Mongoose schema
    ├── server.js           # Main server file
    ├── .env.example        # Environment variables template
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library with hooks
- **Vite** - Lightning-fast build tool
- **Modern CSS** - Dark theme with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 📋 Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download Community Edition](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## 🚀 Installation & Setup

### 1. Clone or Extract the Project

Navigate to the project directory:
```bash
cd todo-app
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

In the `server` folder, copy `.env.example` to `.env` and update if needed:
```bash
# Copy .env.example to .env
cp .env.example .env
```

The default `.env` file includes:
```
MONGODB_URI=mongodb://localhost:27017/todo-app
PORT=5000
NODE_ENV=development
```

**If using MongoDB Atlas (cloud):**
Replace `MONGODB_URI` with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
```

### 4. Start MongoDB

**If using local MongoDB:**
```bash
mongod
```

**If using MongoDB Atlas**, it's already running in the cloud.

### 5. Start the Server

```bash
# In the server folder
npm run dev  # Uses nodemon for auto-restart on file changes
```

You should see:
```
✅ Connected to MongoDB successfully
🚀 Server is running on http://localhost:5000
```

### 6. Install Client Dependencies

In a new terminal, navigate to the client folder:
```bash
cd client
npm install
```

### 7. Start the Development Server

```bash
# In the client folder
npm run dev
```

Open your browser and go to: `http://localhost:5173`

## 📖 How to Use

1. **Add a Task** - Type in the input field and click "+ Add" or press Enter
2. **Complete a Task** - Click the checkbox next to any task
3. **Edit a Task** - Click the ✏️ icon to edit the task text
4. **Delete a Task** - Click the 🗑️ icon to remove a task
5. **Track Progress** - See your completion status in the header

## 🔌 API Endpoints

The backend provides these REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Check server status |

### Example API Usage

**Create a Task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn React", "description": "Study React hooks and state management"}'
```

**Get All Tasks:**
```bash
curl http://localhost:5000/api/tasks
```

**Update a Task:**
```bash
curl -X PUT http://localhost:5000/api/tasks/{task_id} \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a Task:**
```bash
curl -X DELETE http://localhost:5000/api/tasks/{task_id}
```

## 📚 Code Examples

### Adding a Task (Frontend)

```javascript
// From services/taskService.js
const handleAddTask = async (e) => {
  e.preventDefault();
  
  if (inputValue.trim() === '') {
    alert('Please enter a task');
    return;
  }

  try {
    // Call API to add task
    const newTask = await addTask(inputValue.trim());
    // Add to local state
    setTasks([newTask, ...tasks]);
    // Clear input
    setInputValue('');
  } catch (err) {
    setError('Failed to add task');
  }
};
```

### Task Model (Backend)

```javascript
// From models/Task.js
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 100,
  },
  description: String,
  completed: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });
```

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running (`mongod` in terminal)
- Check MongoDB URI in `.env` file
- For Atlas, verify your IP is whitelisted

### "Server not running" on frontend
- Verify backend is running on port 5000
- Check for error messages in server terminal
- Restart both servers

### "Port already in use"
- Server: Change PORT in `.env` file
- Client: Vite will auto-increment port if 5173 is taken

### CORS errors
- Make sure server includes CORS middleware
- Frontend URL should be in CORS whitelist in `server.js`

## 📝 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Schema Guide](https://mongoosejs.com/docs/guide.html)
- [Vite Documentation](https://vitejs.dev/)

## 🎓 Key Concepts

This project demonstrates:
- **React Hooks** - useState, useEffect for state management
- **REST API Design** - Standard CRUD operations
- **MongoDB & Mongoose** - Database schema and queries
- **Async/Await** - Handling asynchronous operations
- **Responsive Design** - Mobile-first CSS approach
- **Component Architecture** - Modular, reusable components
- **Error Handling** - User-friendly error messages

## 🤝 Contributing

This is a beginner-friendly project. Feel free to:
- Add new features
- Improve the UI
- Add more validation
- Implement filtering/sorting
- Add local storage backup

## 📜 License

This project is open source and available for learning purposes.

## ❓ FAQ

**Q: Can I use this project for production?**
A: This is a learning project. For production, add authentication, input validation, rate limiting, and security headers.

**Q: How do I deploy this?**
A: You can deploy using Heroku, AWS, DigitalOcean, or Netlify (frontend) + any backend hosting.

**Q: Can I add user authentication?**
A: Yes! This would be a great next feature to learn about JWT tokens and secure authentication.

---

Made with ❤️ for learning and development!
