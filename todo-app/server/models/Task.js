import mongoose from 'mongoose';

// Define the Task schema
const taskSchema = new mongoose.Schema(
  {
    // Title of the task
    title: {
      type: String,
      required: [true, 'Please provide a task title'],
      trim: true,
      maxlength: 100,
    },
    // Description of the task (optional)
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    // Whether the task is completed
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Create and export the Task model
const Task = mongoose.model('Task', taskSchema);

export default Task;
