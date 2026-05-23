import { useContext, useState } from 'react';
import {
  Check,
  ClipboardList,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import './App.css';
import { TaskContext } from './TaskContext.jsx';

function LoginPage({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail) {
      setError('Enter your name and email to continue.');
      return;
    }

    if (!normalizedEmail.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }

    onLogin({
      name: trimmedName,
      email: normalizedEmail,
    });
  };

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-copy">
          <div className="brand-mark">
            <ClipboardList size={28} />
          </div>
          <p className="login-kicker">Todo App</p>
          <h1>Sign in to your tasks</h1>
          <p>Use your email to keep your Convex task list separate.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="login-error">{error}</div>}

          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Yuvraj"
              autoComplete="name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <button type="submit">
            <LogIn size={18} />
            Login
          </button>
        </form>
      </section>
    </main>
  );
}

function App() {
  const {
    user,
    handleLogin,
    handleLogout,
    tasks,
    loading,
    completedCount,
    totalCount,
    inputValue,
    setInputValue,
    handleAddTask,
    handleToggleTask,
    handleDeleteTask,
    editingId,
    editingTitle,
    setEditingTitle,
    handleEditStart,
    handleEditSave,
    handleEditCancel,
    error,
    setError,
  } = useContext(TaskContext);

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container header-content">
          <div>
            <h1 className="title">
              <ClipboardList size={34} />
              My Tasks
            </h1>
            <p className="subtitle">
              {completedCount} of {totalCount} tasks completed
            </p>
          </div>
          <div className="user-menu">
            <span>
              <UserRound size={17} />
              {user.name}
            </span>
            <button type="button" onClick={handleLogout} title="Logout">
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <div className="card card-input">
            {error && (
              <div className="error-message">
                Warning: {error}
                <button
                  className="error-close"
                  onClick={() => setError(null)}
                  title="Dismiss error"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            <form onSubmit={handleAddTask} className="input-form">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add a new task..."
                className="task-input"
              />
              <button type="submit" className="add-button">
                <Plus size={19} />
                Add
              </button>
            </form>
          </div>

          <div className="card card-tasks">
            {loading ? (
              <div className="loading">Loading tasks...</div>
            ) : tasks.length === 0 ? (
              <div className="empty-state">
                <Sparkles size={34} />
                <p>No tasks yet. Add one to get started.</p>
              </div>
            ) : (
              <ul className="tasks-list">
                {tasks.map((task) => (
                  <li key={task._id} className="task-item">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleTask(task)}
                      className="task-checkbox"
                      title="Toggle complete"
                    />

                    {editingId === task._id ? (
                      <div className="task-edit">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="task-edit-input"
                          autoFocus
                        />
                        <button
                          onClick={() => handleEditSave(task._id)}
                          className="save-button"
                          title="Save task"
                        >
                          <Check size={16} />
                          Save
                        </button>
                        <button
                          onClick={handleEditCancel}
                          className="cancel-button"
                          title="Cancel edit"
                        >
                          <X size={16} />
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="task-content">
                        <span
                          className={`task-title ${
                            task.completed ? 'completed' : ''
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>
                    )}

                    {editingId !== task._id && (
                      <div className="task-actions">
                        <button
                          onClick={() => handleEditStart(task)}
                          className="edit-button"
                          title="Edit task"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task._id)}
                          className="delete-button"
                          title="Delete task"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Todo App v1.0 - Convex DB</p>
      </footer>
    </div>
  );
}

export default App;
