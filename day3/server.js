const express = require("express");

const app = express();
app.use(express.json());

let user = [];
// create
app.post("/create", (req, res) => {
  let body = req.body;
  user.push(body);
  res.send("user save successfully");
});
// read
app.get("/", (req, res) => {
  res.send(user);
});

app.put("/update/:id", (req, res) => {
  let { id } = req.params;
  let { name } = req.body;
  let updateUser = user.map((val) => (val.id === id ? { ...val, name } : val));
  user = updateUser;
  res.send("data update successfully");
});

app.delete("/delete/:id", (req, res) => {
  let { id } = req.params;
  let userData = user.filter((val) => val.id !== id);
  user = userData;
  res.send("user deleted successfully");
});

let port = 3000;

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
