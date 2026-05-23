# Todo App - Project Context

## Project Overview
This is a full-stack Todo application built with React, Vite, and Convex backend. It allows users to manage their tasks with features like creating, editing, completing, and deleting todos after authenticating with their email.

## Tech Stack
- **Frontend**: React 18, Vite, CSS
- **Backend**: Convex (serverless backend)
- **State Management**: React Context API (TaskContext)
- **UI Icons**: Lucide React
- **Styling**: Custom CSS with modern design

## Project Structure
```
todo-app/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx        # Main app component
│   │   ├── TaskContext.jsx # Global state management (NEW)
│   │   ├── main.jsx       # Entry point
│   │   ├── App.css        # Styles
│   │   └── services/      # API/utility services
│   ├── convex/            # Convex backend functions
│   │   ├── schema.js      # Database schema
│   │   ├── tasks.js       # Task mutations and queries
│   │   └── _generated/    # Auto-generated Convex types
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Dependencies
└── server/                # Optional: Additional server setup
    ├── models/            # Data models
    └── routes/            # API routes

## Key Features

### Authentication
- Simple email/name login (no password)
- User data stored in localStorage
- Separate task lists per user email

### Task Management
- Create new tasks
- Mark tasks as complete/incomplete
- Edit task titles
- Delete tasks with confirmation
- Real-time task synchronization via Convex

### UI/UX
- Clean, modern interface
- Loading states
- Error handling with dismissible notifications
- Empty state when no tasks exist
- Task completion counter

## TaskContext.jsx - Global State Management

The **TaskContext.jsx** file is the central hub for all state and business logic:

### What it provides:
1. **User State**
   - `user` - Current logged-in user
   - `handleLogin()` - Authenticate user
   - `handleLogout()` - Clear user session

2. **Task State**
   - `tasks` - Array of all tasks
   - `loading` - Loading indicator
   - `completedCount` - Number of completed tasks
   - `totalCount` - Total number of tasks

3. **Input State**
   - `inputValue` - New task input field value
   - `setInputValue()` - Update input value

4. **Task Handlers**
   - `handleAddTask()` - Create a new task
   - `handleToggleTask()` - Mark task complete/incomplete
   - `handleDeleteTask()` - Delete a task with confirmation

5. **Edit State & Handlers**
   - `editingId` - Currently editing task ID
   - `editingTitle` - Currently editing task title
   - `handleEditStart()` - Start editing a task
   - `handleEditSave()` - Save edited task
   - `handleEditCancel()` - Cancel editing

6. **Error State**
   - `error` - Error messages
   - `setError()` - Set or clear errors

### All handlers use useCallback for performance optimization

## How to Use the Context

### 1. Wrap your App with TaskProvider in main.jsx:
```javascript
import { TaskProvider } from './TaskContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TaskProvider>
      <App />
    </TaskProvider>
  </React.StrictMode>
);
```

### 2. Use the context in components:
```javascript
import { useContext } from 'react';
import { TaskContext } from './TaskContext';

function MyComponent() {
  const { user, tasks, handleAddTask } = useContext(TaskContext);
  
  // Now use these values in your component
}
```

## Convex Backend Functions (convex/tasks.js)

The Convex backend handles:
- **list** - Query all tasks for a specific user
- **create** - Create a new task
- **update** - Update task title or completion status
- **remove** - Delete a task

All functions require `ownerEmail` to maintain user isolation.

## Data Flow

1. User logs in → stored in localStorage
2. App queries tasks from Convex for that user's email
3. User adds/edits/deletes task → mutation sent to Convex
4. Convex updates database → real-time update in React
5. Error states handled gracefully with user feedback

## Getting Started

### Install dependencies:
```bash
cd client
npm install
```

### Start development server:
```bash
npm run dev
```

### Build for production:
```bash
npm run build
```

## File Navigation

- **UI Components**: Look in `src/App.jsx`
- **State/Logic**: Look in `src/TaskContext.jsx`
- **Backend Queries**: Look in `convex/tasks.js`
- **Database Schema**: Look in `convex/schema.js`
- **Styling**: Look in `src/App.css` and `src/index.css`

## Common Tasks for New Developers

### Adding a new feature:
1. Add state in `TaskContext.jsx`
2. Add handler function in `TaskContext.jsx`
3. Add/modify Convex function in `convex/tasks.js` if backend change needed
4. Use context value in `App.jsx` component

### Debugging:
- Check browser console for errors
- Check Convex dashboard for backend issues
- localStorage contains user session data (can clear it to reset)
- `useQuery` shows loading state during data fetch

### Performance:
- All handlers use `useCallback` to prevent unnecessary re-renders
- Context is split into logical groups for optimization
- Consider splitting context further if adding many features

## Troubleshooting

**Tasks not loading?**
- Check if user is logged in (email required)
- Verify Convex connection in browser console
- Check convex/tasks.js query permissions

**Changes not saving?**
- Check for error messages on screen
- Verify user email in localStorage
- Check Convex mutation return values

**UI not updating?**
- Ensure useContext hook is properly imported
- Check that component is wrapped in TaskProvider
- Verify handler functions are being called

---

**Last Updated**: May 23, 2026
**Key Technologies**: React, Vite, Convex, Context API
