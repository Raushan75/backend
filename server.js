// let http=require('http');

// let server=http.createServer((req,res)=>{
//     if(req.url==='/users'){
//         res.end("Users page");
//     }
//     if(req.url==='/home'){
//         res.end("Home page");
//     }
//     if (req.url === "/contact") {
//       res.end("Contact page");
//     }
   
// });
// server.listen(3000,()=>{
//     console.log("Server is running on port 3000");
// });

const express = require("express");

const app = express();
// middleware for accepting json data from the request body
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Home page");
})

app.get("/products", (req, res) => {
    res.send("Products page");
})

app.post("/create", (req, res) => {
    // create
    console.log(req.body);
    res.send("Create page");
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})