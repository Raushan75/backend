const express = require("express");
const connectDb = require("./config/db");
const notesRoute = require("./routes/note.route");
const cors = require("cors");
const app = express();
connectDb();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("done");
});

app.use("/notes", notesRoute);

module.exports = app;
