const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const projectSchema = new Schema({
  name: String,

  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
  },

  budget: Number,

  status: {
    type: String,
    enum: ["active", "completed"],
  },
});
const ProjectModel = mongoose.model("Project", projectSchema);
module.exports = ProjectModel;
