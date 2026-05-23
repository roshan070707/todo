import { createContext, useState, useCallback, useMemo } from 'react';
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

  // UI state
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [error, setError] = useState(null);

  // Computed values
  const tasks = queriedTasks ?? [];
  const loading = queriedTasks === undefined;
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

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
  }, []);

  // Task handlers
  const handleAddTask = useCallback(
    async (e) => {
      e.preventDefault();

      if (inputValue.trim() === '') {
        alert('Please enter a task');
        return;
      }

      try {
        setError(null);
        await createTask({ ownerEmail, title: inputValue.trim() });
        setInputValue('');
      } catch (err) {
        setError('Failed to add task');
        console.error('Error:', err);
      }
    },
    [inputValue, ownerEmail, createTask]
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
        } catch (err) {
          setError('Failed to delete task');
          console.error('Error:', err);
        }
      }
    },
    [ownerEmail, removeTask]
  );

  // Edit handlers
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

  const value = {
    // User
    user,
    handleLogin,
    handleLogout,

    // Tasks
    tasks,
    loading,
    completedCount,
    totalCount,
    inputValue,
    setInputValue,

    // Task handlers
    handleAddTask,
    handleToggleTask,
    handleDeleteTask,

    // Editing
    editingId,
    editingTitle,
    setEditingTitle,
    handleEditStart,
    handleEditSave,
    handleEditCancel,

    // Error
    error,
    setError,
  };

  return (
    <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
  );
}
