const express = require("express");
const connectDb = require("./config/db");
const notesRoute = require("./routes/note.route");
const app = express();
connectDb();

app.use(express.json());
app.get("/", (req, res) => {
  res.send("done");
});

app.use("/notes", notesRoute);

module.exports = app;
