const express = require("express");
const app = express();
const connectDb = require("./config/db");
const NodeModel = require("./model/note.model");
app.use(express.json())
connectDb();
app.get("/", (req, res) => {
  res.send("done");
});
app.post("/create",async(req,res) =>{
    let {title, description}= req.body
    const newNote = await NodeModel.create({
      title,
      description,
    });
    res.send({
        success:true,
        message:"Note create sucessful",
        data:newNote
    })
    
})  
module.exports = app;
