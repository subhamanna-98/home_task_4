const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
   name: String,
  email: String,
  role: String,
  departmentId: {
    type: Schema.Types.ObjectId,
    ref: "Department",
  },
  salary: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const UserModel = mongoose.model("User", userSchema);
module.exports = UserModel;