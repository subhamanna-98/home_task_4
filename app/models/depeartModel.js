const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const depeartSchema = new Schema({
      name: String,
  location: String,
})
const Departmodel = mongoose.model("Department",depeartSchema)
module.exports = Departmodel