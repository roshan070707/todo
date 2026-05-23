import express from 'express';
import crypto from 'crypto';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

const router = express.Router();
const memoryTasks = [];

const isMongoConnected = () => mongoose.connection.readyState === 1;
const createMemoryTask = ({ title, description = '' }) => {
  const now = new Date().toISOString();
  return {
    _id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
};

// GET all tasks
// Returns an array of all tasks sorted by creation date (newest first)
router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.status(200).json({
        success: true,
        data: memoryTasks,
      });
    }

    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message,
    });
  }
});

// GET a single task by ID
router.get('/:id', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const task = memoryTasks.find((item) => item._id === req.params.id);
      if (!task) {
        return res.status(404).json({
          success: false,
          message: 'Task not found',
        });
      }

      return res.status(200).json({
        success: true,
        data: task,
      });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching task',
      error: error.message,
    });
  }
});

// POST - Create a new task
// Expects { title, description (optional) }
router.post('/', async (req, res) => {
  try {
    // Validate that title is provided
    if (!req.body.title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a task title',
      });
    }

    if (!isMongoConnected()) {
      const task = createMemoryTask(req.body);
      memoryTasks.unshift(task);

      return res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task,
      });
    }

    // Create new task with provided data
    const task = new Task({
      title: req.body.title,
      description: req.body.description || '',
      completed: false,
    });

    // Save task to database
    const savedTask = await task.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: savedTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating task',
      error: error.message,
    });
  }
});

// PUT - Update a task by ID
// Can update title, description, or completed status
router.put('/:id', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const taskIndex = memoryTasks.findIndex((item) => item._id === req.params.id);
      if (taskIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Task not found',
        });
      }

      memoryTasks[taskIndex] = {
        ...memoryTasks[taskIndex],
        ...req.body,
        _id: memoryTasks[taskIndex]._id,
        updatedAt: new Date().toISOString(),
      };

      return res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: memoryTasks[taskIndex],
      });
    }

    // Find task by ID and update with new data
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return the updated document
        runValidators: true, // Run schema validators
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating task',
      error: error.message,
    });
  }
});

// DELETE - Remove a task by ID
router.delete('/:id', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const taskIndex = memoryTasks.findIndex((item) => item._id === req.params.id);
      if (taskIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Task not found',
        });
      }

      const [task] = memoryTasks.splice(taskIndex, 1);

      return res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
        data: task,
      });
    }

    // Find task by ID and delete it
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message,
    });
  }
});

export default router;
