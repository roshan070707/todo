# 📚 Code Guide - Understanding Your Todo App

This guide explains the key files and how they work together.

## Frontend (React + Vite)

### App.jsx - The Main Component

This is where all the magic happens! It uses React Hooks to manage the todo app state.

**Key Functions:**
- `loadTasks()` - Fetches all tasks from the server
- `handleAddTask()` - Adds a new task
- `handleToggleTask()` - Marks a task complete/incomplete
- `handleDeleteTask()` - Removes a task
- `handleEditStart()` - Enters edit mode
- `handleEditSave()` - Saves edited task
- `handleEditCancel()` - Cancels editing

**State Variables:**
```javascript
const [tasks, setTasks] = useState([]);           // All tasks
const [inputValue, setInputValue] = useState(''); // Current input
const [editingId, setEditingId] = useState(null); // Task being edited
const [loading, setLoading] = useState(true);     // Loading state
const [error, setError] = useState(null);         // Error message
```

### services/taskService.js - API Communication

This file handles all communication with the backend. Each function makes a fetch request to the API.

**Functions:**
- `fetchTasks()` - GET all tasks
- `addTask(title, description)` - POST new task
- `updateTask(id, updates)` - PUT to update task
- `deleteTask(id)` - DELETE a task

Example:
```javascript
// This fetches tasks from http://localhost:5000/api/tasks
const tasks = await fetchTasks();
```

### App.css & index.css - Styling

**Color Scheme:**
- Dark navy background (`--bg-primary`)
- Light text (`--text-primary`)
- Blue accents (`--accent-primary`)
- Green for completed (`--success`)
- Red for delete (`--danger`)

**Key Classes:**
- `.card` - Box styling for input and tasks
- `.task-item` - Individual task styling
- `.task-checkbox` - Checkbox styling
- `.task-actions` - Edit/Delete buttons

## Backend (Express + MongoDB)

### server.js - Main Server File

This file:
1. Creates an Express app
2. Connects to MongoDB
3. Sets up middleware (CORS, JSON parsing)
4. Mounts API routes
5. Starts the server

```javascript
app.use('/api/tasks', taskRoutes); // Mount routes
mongoose.connect(MONGODB_URI);     // Connect to DB
app.listen(PORT);                   // Start server
```

### routes/tasks.js - API Endpoints

Defines all the REST API endpoints:

**GET /api/tasks** - Fetches all tasks
```javascript
const tasks = await Task.find().sort({ createdAt: -1 });
```

**POST /api/tasks** - Creates new task
```javascript
const task = new Task({ title, description, completed: false });
await task.save();
```

**PUT /api/tasks/:id** - Updates a task
```javascript
const task = await Task.findByIdAndUpdate(id, updates);
```

**DELETE /api/tasks/:id** - Deletes a task
```javascript
await Task.findByIdAndDelete(id);
```

### models/Task.js - Database Schema

Defines the structure of a task in MongoDB:

```javascript
{
  _id: ObjectId,                    // Unique ID (auto-generated)
  title: String,                    // Task name (required)
  description: String,              // Optional description
  completed: Boolean,               // Is it done?
  createdAt: Date,                  // When created
  updatedAt: Date                   // When last updated
}
```

## How It All Works Together

### Adding a Task - The Journey

1. **User types in input** → App.jsx updates `inputValue` state
2. **User clicks "Add"** → `handleAddTask()` calls `addTask()` from taskService
3. **taskService sends request** → POST to http://localhost:5000/api/tasks
4. **Server receives request** → routes/tasks.js handles POST
5. **Server creates task** → models/Task.js saves to MongoDB
6. **Server sends response** → JSON with new task data
7. **Frontend receives data** → taskService returns the task
8. **App updates state** → `setTasks()` adds new task to list
9. **Component re-renders** → JSX shows the new task

```
User Input → App.jsx → taskService.js → Express Server → MongoDB
                                           ↓
                          ← Response flows back ←
                              ↓
                        setState → Re-render
```

### Checking Off a Task - The Journey

1. **User clicks checkbox** → `handleToggleTask()` is called
2. **Task data sent** → `updateTask()` sends PUT request
3. **Server updates** → Task's `completed` field flipped
4. **New task returned** → Frontend receives updated task
5. **State updated** → Task in list is updated
6. **UI shows change** → Checkbox checked, text gets strikethrough

## Common Patterns to Learn

### 1. Using State Hooks

```javascript
// Declare state
const [tasks, setTasks] = useState([]);

// Update state
setTasks([newTask, ...tasks]);

// The component automatically re-renders!
```

### 2. Making API Calls

```javascript
try {
  const response = await fetch(url, options);
  const data = await response.json();
  return data;
} catch (error) {
  console.error('API Error:', error);
}
```

### 3. Using useEffect

```javascript
// Runs when component mounts (once)
useEffect(() => {
  loadTasks();
}, []);

// Dependency array [] means "run once on mount"
```

### 4. Handling Events

```javascript
const handleAddTask = async (e) => {
  e.preventDefault();  // Don't reload page
  // Do something...
};

<form onSubmit={handleAddTask}>
  <input ... />
  <button type="submit">Add</button>
</form>
```

## Tips for Learning

1. **Read the Comments** - Every file has detailed comments explaining the code
2. **Use Browser DevTools** - Press F12 to see console errors
3. **Check Server Logs** - Terminal shows what's happening on backend
4. **Try Small Changes** - Modify colors, text, or add features
5. **Experiment with Console** - Type `fetch()` in browser console to test API

## What You've Learned

✅ React functional components and hooks
✅ REST API design and HTTP methods
✅ MongoDB and Mongoose data modeling
✅ Express.js routing
✅ Async/await and error handling
✅ Responsive CSS design
✅ Full-stack architecture

## Next Steps to Enhance

- Add task categories or tags
- Implement due dates
- Add user authentication
- Add local storage backup
- Implement search/filter
- Add dark/light theme toggle
- Deploy to production

---

Keep learning! 🚀
