import { createContext, useState, useCallback, useMemo, useEffect } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';

export const TaskContext = createContext();

const savedUser = () => {
  const rawUser = localStorage.getItem('todo-user');

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch {
    localStorage.removeItem('todo-user');
    return null;
  }
};

const savedTheme = () => {
  const theme = localStorage.getItem('todo-theme');
  return theme || 'theme-ink';
};

export function TaskProvider({ children }) {
  // User state
  const [user, setUser] = useState(savedUser);

  // Task queries and mutations
  const ownerEmail = user?.email;
  const queryArgs = useMemo(
    () => (ownerEmail ? { ownerEmail } : 'skip'),
    [ownerEmail]
  );
  const queriedTasks = useQuery(api.tasks.list, queryArgs);
  const createTask = useMutation(api.tasks.create);
  const updateTask = useMutation(api.tasks.update);
  const removeTask = useMutation(api.tasks.remove);

  // UI / Filters & Themes States
  const [inputValue, setInputValue] = useState('');
  const [inputPriority, setInputPriority] = useState('medium');
  const [inputCategory, setInputCategory] = useState('None');
  const [inputDueDate, setInputDueDate] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  
  const [theme, setTheme] = useState(savedTheme);
  
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [error, setError] = useState(null);

  // Active drawer task ID
  const [activeDetailTaskId, setActiveDetailTaskId] = useState(null);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('todo-theme', theme);
  }, [theme]);

  // Computed live raw list
  const tasks = queriedTasks ?? [];
  const loading = queriedTasks === undefined;

  // Real-time live detail task (always syncs with the live server list)
  const activeDetailTask = useMemo(() => {
    if (!activeDetailTaskId) return null;
    return tasks.find((t) => t._id === activeDetailTaskId) || null;
  }, [tasks, activeDetailTaskId]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Streak calculation based on completed tasks
  const streak = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.completed && t.createdAt);
    if (completedTasks.length === 0) return 0;

    // Unique completion days in YYYY-MM-DD
    const completedDays = [
      ...new Set(
        completedTasks.map((t) => {
          const date = new Date(t.createdAt);
          return date.toISOString().split('T')[0];
        })
      ),
    ].sort((a, b) => new Date(b) - new Date(a)); // Descending order

    if (completedDays.length === 0) return 0;

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // If most recently completed is not today or yesterday, streak is broken
    if (completedDays[0] !== todayStr && completedDays[0] !== yesterdayStr) {
      return 0;
    }

    let currentStreak = 1;
    for (let i = 0; i < completedDays.length - 1; i++) {
      const d1 = new Date(completedDays[i]);
      const d2 = new Date(completedDays[i + 1]);
      const diffTime = Math.abs(d1 - d2);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        currentStreak++;
      } else if (diffDays > 1) {
        break;
      }
    }
    return currentStreak;
  }, [tasks]);

  // Dynamically filtered and sorted tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Keyword search (checks title, category, description)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.category && t.category.toLowerCase().includes(q)) ||
          (t.description && t.description.toLowerCase().includes(q))
      );
    }

    // 2. State filtering
    const todayStr = new Date().toISOString().split('T')[0];
    if (filter === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (filter === 'completed') {
      result = result.filter((t) => t.completed);
    } else if (filter === 'overdue') {
      result = result.filter((t) => !t.completed && t.dueDate && t.dueDate < todayStr);
    }

    // 3. Sorting logic
    if (sortBy === 'created') {
      result.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } else if (sortBy === 'due') {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    } else if (sortBy === 'priority') {
      const priorityWeight = { high: 3, medium: 2, low: 1 };
      result.sort((a, b) => {
        const wA = priorityWeight[a.priority] || 2;
        const wB = priorityWeight[b.priority] || 2;
        if (wA !== wB) return wB - wA;
        return (b.createdAt || 0) - (a.createdAt || 0); // fallback
      });
    }

    return result;
  }, [tasks, searchQuery, filter, sortBy]);

  // User handlers
  const handleLogin = useCallback((nextUser) => {
    localStorage.setItem('todo-user', JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('todo-user');
    setUser(null);
    setInputValue('');
    setEditingId(null);
    setEditingTitle('');
    setError(null);
    setActiveDetailTaskId(null);
    setSearchQuery('');
    setFilter('all');
    setSortBy('created');
  }, []);

  // Task CRUD handlers
  const handleAddTask = useCallback(
    async (e) => {
      e.preventDefault();

      if (inputValue.trim() === '') {
        alert('Please enter a task');
        return;
      }

      try {
        setError(null);
        await createTask({
          ownerEmail,
          title: inputValue.trim(),
          priority: inputPriority,
          category: inputCategory,
          dueDate: inputDueDate,
        });
        
        // Reset inputs
        setInputValue('');
        setInputPriority('medium');
        setInputCategory('None');
        setInputDueDate('');
      } catch (err) {
        setError('Failed to add task');
        console.error('Error:', err);
      }
    },
    [inputValue, ownerEmail, createTask, inputPriority, inputCategory, inputDueDate]
  );

  const handleToggleTask = useCallback(
    async (task) => {
      try {
        setError(null);
        await updateTask({
          id: task._id,
          ownerEmail,
          completed: !task.completed,
        });
      } catch (err) {
        setError('Failed to update task');
        console.error('Error:', err);
      }
    },
    [ownerEmail, updateTask]
  );

  const handleDeleteTask = useCallback(
    async (id) => {
      if (window.confirm('Are you sure you want to delete this task?')) {
        try {
          setError(null);
          await removeTask({ id, ownerEmail });
          if (activeDetailTaskId === id) {
            setActiveDetailTaskId(null);
          }
        } catch (err) {
          setError('Failed to delete task');
          console.error('Error:', err);
        }
      }
    },
    [ownerEmail, removeTask, activeDetailTaskId]
  );

  // Inline edit handlers
  const handleEditStart = useCallback((task) => {
    setEditingId(task._id);
    setEditingTitle(task.title);
  }, []);

  const handleEditSave = useCallback(
    async (id) => {
      if (editingTitle.trim() === '') {
        alert('Task title cannot be empty');
        return;
      }

      try {
        setError(null);
        await updateTask({ id, ownerEmail, title: editingTitle.trim() });
        setEditingId(null);
        setEditingTitle('');
      } catch (err) {
        setError('Failed to update task');
        console.error('Error:', err);
      }
    },
    [editingTitle, ownerEmail, updateTask]
  );

  const handleEditCancel = useCallback(() => {
    setEditingId(null);
    setEditingTitle('');
  }, []);

  // Advanced metadata modifiers (for detail drawer)
  const handleUpdateTaskField = useCallback(
    async (taskId, fields) => {
      try {
        setError(null);
        await updateTask({
          id: taskId,
          ownerEmail,
          ...fields,
        });
      } catch (err) {
        setError('Failed to update task metadata');
        console.error('Error:', err);
      }
    },
    [ownerEmail, updateTask]
  );

  // Subtask Checklist Handlers
  const handleAddSubtask = useCallback(
    async (taskId, subtaskTitle) => {
      const taskObj = tasks.find((t) => t._id === taskId);
      if (!taskObj) return;

      const subtasks = taskObj.subtasks ? [...taskObj.subtasks] : [];
      const newSub = {
        id: Math.random().toString(36).substring(2, 11),
        title: subtaskTitle.trim(),
        completed: false,
      };
      
      subtasks.push(newSub);
      await handleUpdateTaskField(taskId, { subtasks });
    },
    [tasks, handleUpdateTaskField]
  );

  const handleToggleSubtask = useCallback(
    async (taskId, subtaskId) => {
      const taskObj = tasks.find((t) => t._id === taskId);
      if (!taskObj || !taskObj.subtasks) return;

      const subtasks = taskObj.subtasks.map((sub) =>
        sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
      );

      await handleUpdateTaskField(taskId, { subtasks });
    },
    [tasks, handleUpdateTaskField]
  );

  const handleDeleteSubtask = useCallback(
    async (taskId, subtaskId) => {
      const taskObj = tasks.find((t) => t._id === taskId);
      if (!taskObj || !taskObj.subtasks) return;

      const subtasks = taskObj.subtasks.filter((sub) => sub.id !== subtaskId);

      await handleUpdateTaskField(taskId, { subtasks });
    },
    [tasks, handleUpdateTaskField]
  );

  const handleClearCompleted = useCallback(async () => {
    const completedTasks = tasks.filter((t) => t.completed);
    if (completedTasks.length === 0) return;

    if (window.confirm(`Are you sure you want to clear all ${completedTasks.length} completed tasks?`)) {
      try {
        setError(null);
        for (const task of completedTasks) {
          await removeTask({ id: task._id, ownerEmail });
        }
        setActiveDetailTaskId(null);
      } catch (err) {
        setError('Failed to clear completed tasks');
        console.error('Error:', err);
      }
    }
  }, [tasks, ownerEmail, removeTask]);

  const value = {
    // User
    user,
    handleLogin,
    handleLogout,

    // Tasks & Live List
    tasks,
    filteredTasks,
    loading,
    completedCount,
    totalCount,
    completionRate,
    streak,
    
    // Add Form States
    inputValue,
    setInputValue,
    inputPriority,
    setInputPriority,
    inputCategory,
    setInputCategory,
    inputDueDate,
    setInputDueDate,

    // Navigation and filters
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    theme,
    setTheme,

    // Task CRUD & updates
    handleAddTask,
    handleToggleTask,
    handleDeleteTask,
    handleUpdateTaskField,
    handleClearCompleted,

    // Inline Editing
    editingId,
    editingTitle,
    setEditingTitle,
    handleEditStart,
    handleEditSave,
    handleEditCancel,

    // Drawer pane
    activeDetailTask,
    setActiveDetailTaskId,
    
    // Subtasks checklists
    handleAddSubtask,
    handleToggleSubtask,
    handleDeleteSubtask,

    // Error
    error,
    setError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
