const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const taskSchema = new Schema({
  title: String,

  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  projectId: {
    type: Schema.Types.ObjectId,
    ref: "Project",
  },

  status: {
    type: String,
    enum: ["pending", "completed"],
  },

  hoursWorked: Number,
});
const TaskModel = mongoose.model("Task", taskSchema);
module.exports = TaskModel;
