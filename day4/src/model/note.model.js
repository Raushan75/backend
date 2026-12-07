const mongoose = require("mongoose");

let notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    minlength: 10,
  },
});
const NodeModel = mongoose.model("notes", notesSchema);
module.exports = NodeModel;
