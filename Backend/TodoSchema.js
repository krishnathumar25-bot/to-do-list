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
    enum: ["Easy", "Medium", "High"],
  },
  fullfilment: {
    type: Number,
    required: true,
    default: 0,
  },

  status:Boolean
  
});

Task.pre('save', function(next) {
  this.status = this.fullfilment === 100 ? true : false;
  next();
});

Task.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate();
  if(update.fullfilment!== undefined){
    update.status= update.fullfilment ===100;
  }
  next();
  })
export default mongoose.model("Task", Task)