const mongoose = require('mongoose');
const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    requirred: true,
  },
  description: {
    type: String,
    minlength:[20,"Minimum 20 character required"],
    required:true,
  },
});
const NodesModel = mongoose.model("notes",notesSchema);
module.exports=NodesModel