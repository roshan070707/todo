import { useContext, useState, useEffect } from 'react';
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
  Flame,
  Percent,
  Trophy,
  Calendar,
  Search,
  Maximize2,
  Clock,
  TrendingUp,
  Tag,
  AlertTriangle,
  PlusCircle,
  FolderOpen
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
          <p className="login-kicker">Workspace Workspace</p>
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
    filteredTasks,
    loading,
    completedCount,
    totalCount,
    completionRate,
    streak,
    
    // Add form states
    inputValue,
    setInputValue,
    inputPriority,
    setInputPriority,
    inputCategory,
    setInputCategory,
    inputDueDate,
    setInputDueDate,

    // Toolbar states
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    theme,
    setTheme,

    // Operations
    handleAddTask,
    handleToggleTask,
    handleDeleteTask,
    handleUpdateTaskField,
    handleClearCompleted,

    // Editing
    editingId,
    editingTitle,
    setEditingTitle,
    handleEditStart,
    handleEditSave,
    handleEditCancel,

    // Drawer pane
    activeDetailTask,
    setActiveDetailTaskId,

    // Subtask Checklist handlers
    handleAddSubtask,
    handleToggleSubtask,
    handleDeleteSubtask,

    error,
    setError,
  } = useContext(TaskContext);

  // Local state for Drawer Description to optimize server round-trips
  const [localDesc, setLocalDesc] = useState('');
  const [newSubtaskText, setNewSubtaskText] = useState('');

  // Sync drawer description when task changes
  useEffect(() => {
    if (activeDetailTask) {
      setLocalDesc(activeDetailTask.description || '');
    }
  }, [activeDetailTask?._id]);

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const todayStr = new Date().toISOString().split('T')[0];

  // Counts for filters
  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedFilterCount = tasks.filter((t) => t.completed).length;
  const overdueCount = tasks.filter(
    (t) => !t.completed && t.dueDate && t.dueDate < todayStr
  ).length;

  const handleSubtaskAddSubmit = (e) => {
    e.preventDefault();
    if (!newSubtaskText.trim()) return;
    handleAddSubtask(activeDetailTask._id, newSubtaskText.trim());
    setNewSubtaskText('');
  };

  const saveDescriptionChange = () => {
    if (activeDetailTask && localDesc !== (activeDetailTask.description || '')) {
      handleUpdateTaskField(activeDetailTask._id, { description: localDesc });
    }
  };

  return (
    <div className="app">
      {/* Top Header bar */}
      <header className="header">
        <div className="container header-content">
          <div className="title-section">
            <h1 className="title">
              <ClipboardList size={32} />
              Task Workspace
            </h1>
            <p className="subtitle">
              Manage your priorities with cloud real-time updates
            </p>
          </div>
          
          <div className="header-actions">
            {/* Theme switcher dots selector */}
            <div className="theme-selector">
              <span>Theme</span>
              <div className="theme-dots">
                <button
                  type="button"
                  className={`theme-dot ink ${theme === 'theme-ink' ? 'active' : ''}`}
                  onClick={() => setTheme('theme-ink')}
                  title="Sleek Ink"
                />
                <button
                  type="button"
                  className={`theme-dot cyberpunk ${theme === 'theme-cyberpunk' ? 'active' : ''}`}
                  onClick={() => setTheme('theme-cyberpunk')}
                  title="Cyberpunk Neon"
                />
                <button
                  type="button"
                  className={`theme-dot glass ${theme === 'theme-glass' ? 'active' : ''}`}
                  onClick={() => setTheme('theme-glass')}
                  title="Glassmorphic Light"
                />
                <button
                  type="button"
                  className={`theme-dot forest ${theme === 'theme-forest' ? 'active' : ''}`}
                  onClick={() => setTheme('theme-forest')}
                  title="Organic Forest"
                />
              </div>
            </div>

            <div className="user-menu">
              <span>
                <UserRound size={16} />
                {user.name}
              </span>
              <button type="button" onClick={handleLogout} className="logout-btn">
                <LogOut size={15} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Board */}
      <main className="main-content">
        <div className="container">
          
          {/* 1. Productivity Stats Dashboard Grid */}
          <section className="stats-dashboard">
            <div className="stat-card">
              <div className="stat-icon">
                <ClipboardList size={22} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{totalCount}</span>
                <span className="stat-label">Total Tasks</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <Trophy size={22} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{completedCount}</span>
                <span className="stat-label">Completed</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <Percent size={22} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{completionRate}%</span>
                <span className="stat-label">Rate</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <Flame size={22} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{streak} d</span>
                <span className="stat-label">Streak</span>
              </div>
            </div>
          </section>

          {/* 2. Interactive Input Panel */}
          <div className="card card-input">
            {error && (
              <div className="error-message">
                Warning: {error}
                <button
                  className="error-close"
                  onClick={() => setError(null)}
                  title="Dismiss error"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <form onSubmit={handleAddTask} className="input-form">
              <div className="input-main-row">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Create a new task..."
                  className="task-input"
                />
                <button type="submit" className="add-button">
                  <Plus size={19} />
                  Add
                </button>
              </div>
              
              <div className="input-sub-row">
                {/* Priority Selector */}
                <div className="meta-field">
                  <label htmlFor="priority-select">Priority</label>
                  <select
                    id="priority-select"
                    value={inputPriority}
                    onChange={(e) => setInputPriority(e.target.value)}
                  >
                    <option value="low">Low 🟢</option>
                    <option value="medium">Medium 🟡</option>
                    <option value="high">High 🔴</option>
                  </select>
                </div>

                {/* Category Selector */}
                <div className="meta-field">
                  <label htmlFor="category-select">Category</label>
                  <select
                    id="category-select"
                    value={inputCategory}
                    onChange={(e) => setInputCategory(e.target.value)}
                  >
                    <option value="None">None</option>
                    <option value="Work">Work 💼</option>
                    <option value="Personal">Personal 👤</option>
                    <option value="Shopping">Shopping 🛒</option>
                    <option value="Health">Health 🏥</option>
                    <option value="Urgent">Urgent ⚡</option>
                  </select>
                </div>

                {/* Due Date picker */}
                <div className="meta-field">
                  <label htmlFor="due-date-input">Due Date</label>
                  <input
                    id="due-date-input"
                    type="date"
                    value={inputDueDate}
                    onChange={(e) => setInputDueDate(e.target.value)}
                  />
                </div>
              </div>
            </form>
          </div>

          {/* 3. Navigation Search, Sort & Filtering Toolbar */}
          <div className="toolbar-card">
            <div className="toolbar-top">
              {/* Keyword Search */}
              <div className="search-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search tasks, descriptions, or categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>

              {/* Sorting tools */}
              <div className="sort-wrapper">
                <span>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="created">Date Added 📅</option>
                  <option value="priority">Priority ⚠️</option>
                  <option value="due">Due Date ⏰</option>
                </select>
              </div>
            </div>

            <div className="toolbar-bottom">
              {/* Quick Tab Filters */}
              <div className="filter-tabs">
                <button
                  type="button"
                  className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  All Tasks
                  <span className="badge-count">{totalCount}</span>
                </button>
                
                <button
                  type="button"
                  className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  Active
                  <span className="badge-count">{activeCount}</span>
                </button>
                
                <button
                  type="button"
                  className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed
                  <span className="badge-count">{completedFilterCount}</span>
                </button>

                <button
                  type="button"
                  className={`filter-tab ${filter === 'overdue' ? 'active' : ''}`}
                  onClick={() => setFilter('overdue')}
                >
                  Overdue
                  <span className="badge-count">{overdueCount}</span>
                </button>
              </div>

              {/* Clear Completed Action */}
              {completedFilterCount > 0 && (
                <button
                  type="button"
                  className="clear-completed-btn"
                  onClick={handleClearCompleted}
                >
                  Clear Completed
                </button>
              )}
            </div>
          </div>

          {/* 4. Task list card */}
          <div className="card card-tasks">
            {loading ? (
              <div className="loading">Loading tasks from cloud database...</div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <Sparkles size={38} />
                <p>No tasks matched. Start creating your workspace checklist!</p>
              </div>
            ) : (
              <ul className="tasks-list">
                {filteredTasks.map((task) => {
                  const isOverdue =
                    !task.completed && task.dueDate && task.dueDate < todayStr;
                    
                  // Subtask percentage for inline progress rendering
                  const subtasksList = task.subtasks || [];
                  const compSubs = subtasksList.filter((s) => s.completed).length;
                  const totalSubs = subtasksList.length;
                  const percent = totalSubs > 0 ? Math.round((compSubs / totalSubs) * 100) : 0;

                  return (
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
                            <Check size={14} />
                            Save
                          </button>
                          <button
                            onClick={handleEditCancel}
                            className="cancel-button"
                            title="Cancel edit"
                          >
                            <X size={14} />
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="task-content-wrapper">
                          <div className="task-main-row">
                            <span
                              className={`task-title ${
                                task.completed ? 'completed' : ''
                              }`}
                            >
                              {task.title}
                            </span>
                          </div>
                          
                          {/* Metadata Tags and Badges */}
                          <div className="task-badges">
                            {/* Priority tag */}
                            <span className={`badge priority-${task.priority || 'medium'}`}>
                              {task.priority || 'medium'}
                            </span>
                            
                            {/* Category tag */}
                            {task.category && task.category !== 'None' && (
                              <span className="badge category-badge">
                                <Tag size={10} />
                                {task.category}
                              </span>
                            )}
                            
                            {/* Due Date tag */}
                            {task.dueDate && (
                              <span className={`badge due-badge ${isOverdue ? 'overdue' : ''}`}>
                                <Calendar size={10} />
                                {task.dueDate}
                                {isOverdue && ' (Overdue)'}
                              </span>
                            )}

                            {/* Subtask completion tag */}
                            {totalSubs > 0 && (
                              <span className="badge subtasks-badge" title="Subtask checklist">
                                <CheckCircleIcon />
                                {compSubs}/{totalSubs} Completed
                                <span className="task-row-progress-container">
                                  <span 
                                    className="task-row-progress-bar"
                                    style={{ width: `${percent}%` }}
                                  />
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {editingId !== task._id && (
                        <div className="task-actions">
                          {/* Open Details Drawer */}
                          <button
                            onClick={() => setActiveDetailTaskId(task._id)}
                            className="action-btn details"
                            title="Workspace Details & Subtasks"
                          >
                            <Maximize2 size={16} />
                          </button>
                          
                          {/* Edit inline button */}
                          <button
                            onClick={() => handleEditStart(task)}
                            className="action-btn edit"
                            title="Rename Task"
                          >
                            <Pencil size={16} />
                          </button>
                          
                          {/* Delete task button */}
                          <button
                            onClick={() => handleDeleteTask(task._id)}
                            className="action-btn delete"
                            title="Delete Task"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </main>

      {/* Sliding Details Pane / Drawer Panel Overlay */}
      <div
        className={`details-drawer-overlay ${activeDetailTask ? 'open' : ''}`}
        onClick={() => {
          saveDescriptionChange();
          setActiveDetailTaskId(null);
        }}
      />

      {/* Sliding Details Drawer Board */}
      <div className={`details-drawer ${activeDetailTask ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2>
            <FolderOpen size={20} />
            Task Workspace
          </h2>
          <button
            type="button"
            className="close-drawer-btn"
            onClick={() => {
              saveDescriptionChange();
              setActiveDetailTaskId(null);
            }}
          >
            <X size={18} />
          </button>
        </div>

        {activeDetailTask && (
          <div className="drawer-content">
            
            {/* Task Title Edit Field inside Drawer */}
            <div className="drawer-section">
              <h3>Task Title</h3>
              <input
                type="text"
                value={activeDetailTask.title}
                onChange={(e) =>
                  handleUpdateTaskField(activeDetailTask._id, { title: e.target.value })
                }
                className="drawer-task-title"
                title="Click to rename task directly"
              />
            </div>

            {/* Grid for Priority, Category & Due Date fields */}
            <div className="drawer-meta-grid">
              {/* Priority */}
              <div className="drawer-meta-item">
                <label htmlFor="drawer-priority">Priority</label>
                <select
                  id="drawer-priority"
                  value={activeDetailTask.priority || 'medium'}
                  onChange={(e) =>
                    handleUpdateTaskField(activeDetailTask._id, { priority: e.target.value })
                  }
                >
                  <option value="low">Low 🟢</option>
                  <option value="medium">Medium 🟡</option>
                  <option value="high">High 🔴</option>
                </select>
              </div>

              {/* Category */}
              <div className="drawer-meta-item">
                <label htmlFor="drawer-category">Category</label>
                <select
                  id="drawer-category"
                  value={activeDetailTask.category || 'None'}
                  onChange={(e) =>
                    handleUpdateTaskField(activeDetailTask._id, { category: e.target.value })
                  }
                >
                  <option value="None">None</option>
                  <option value="Work">Work 💼</option>
                  <option value="Personal">Personal 👤</option>
                  <option value="Shopping">Shopping 🛒</option>
                  <option value="Health">Health 🏥</option>
                  <option value="Urgent">Urgent ⚡</option>
                </select>
              </div>

              {/* Due Date picker in drawer */}
              <div className="drawer-meta-item" style={{ gridColumn: 'span 2' }}>
                <label htmlFor="drawer-due-date">Due Date</label>
                <input
                  id="drawer-due-date"
                  type="date"
                  value={activeDetailTask.dueDate || ''}
                  onChange={(e) =>
                    handleUpdateTaskField(activeDetailTask._id, { dueDate: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Description section (optimized blur auto-save) */}
            <div className="drawer-section">
              <h3>Task Description</h3>
              <textarea
                value={localDesc}
                onChange={(e) => setLocalDesc(e.target.value)}
                onBlur={saveDescriptionChange}
                placeholder="Describe this task details or add checklist guides..."
                className="description-textarea"
              />
              <span className="description-help">
                Autosaves to server on blur
              </span>
            </div>

            {/* Subtasks checklist section */}
            <div className="drawer-section">
              <h3>Subtasks Checklist</h3>
              
              {/* Checklist completion progress bar */}
              <div className="subtasks-progress">
                <span>Progress</span>
                <span>
                  {activeDetailTask.subtasks?.filter((s) => s.completed).length || 0} of{' '}
                  {activeDetailTask.subtasks?.length || 0}
                </span>
              </div>
              
              <div className="subtasks-progress-bar-container">
                <div
                  className="subtasks-progress-bar"
                  style={{
                    width: `${
                      activeDetailTask.subtasks?.length > 0
                        ? Math.round(
                            (activeDetailTask.subtasks.filter((s) => s.completed).length /
                              activeDetailTask.subtasks.length) *
                              100
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>

              {/* Add checklist item */}
              <form onSubmit={handleSubtaskAddSubmit} className="subtask-form">
                <input
                  type="text"
                  placeholder="Add item to checklist..."
                  value={newSubtaskText}
                  onChange={(e) => setNewSubtaskText(e.target.value)}
                  className="subtask-input"
                />
                <button type="submit" className="subtask-add-btn">
                  Add Item
                </button>
              </form>

              {/* Checklist listing */}
              {activeDetailTask.subtasks && activeDetailTask.subtasks.length > 0 ? (
                <ul className="subtasks-list">
                  {activeDetailTask.subtasks.map((sub) => (
                    <li key={sub.id} className="subtask-item">
                      <div className="subtask-left">
                        <input
                          type="checkbox"
                          checked={sub.completed}
                          onChange={() => handleToggleSubtask(activeDetailTask._id, sub.id)}
                          className="subtask-checkbox"
                        />
                        <span className={`subtask-title ${sub.completed ? 'completed' : ''}`}>
                          {sub.title}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteSubtask(activeDetailTask._id, sub.id)}
                        className="subtask-del-btn"
                        title="Delete checklist item"
                      >
                        <Trash2 size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-subtasks">
                  Checklist is empty. Break this task into small checklist items!
                </div>
              )}
            </div>

          </div>
        )}
      </div>

      <footer className="footer">
        <p>Advanced Workspace Workspace v2.0 - Powered by Convex Serverless DB</p>
      </footer>
    </div>
  );
}

// Simple internal icon definition to avoid missing imports
function CheckCircleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: '1px' }}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default App;
