import mongoose from 'mongoose';
const { Schema } = mongoose;

const Task = new Schema({

  TaskName: String,
  Description: String,
  Category: String,
  Date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  priority: {
    type: String,
    set:(val)=> val.charAt(0).toUpperCase() + val.slice(1),
     enum: ["Easy", "Medium", "High"],
     required: true,
  },
  fullfilment: {
    type: Number,
    required: true,
    default: 0,
  },
  status: Boolean
});

export default mongoose.model("Task", Task)