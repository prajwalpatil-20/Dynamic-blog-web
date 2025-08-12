const express=require("express");
const app=express();

let port=8080;

app.listen(port,()=>{
  console.log(`App is listening on ${port}`);
});


const { v4: uuidv4 } = require('uuid');

var methodOverride = require('method-override');
app.use(methodOverride("_method"));

let posts=[
    {
        id:uuidv4(),
        username:"prajyot patil",
        content:"hello evryone Im hardworking"
    },
    {
        id:uuidv4(),
        username:"prajwal patil",
        content:"are you intelligent like me"
    },
    {
        id:uuidv4(),
        username:"kushal patil",
        content:"yeah ive acheived it finally"
    },
    {
        id:uuidv4(),
        username:"radhika patil",
        content:"thannks"
    },

];

const path=require("path");

//middleware
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));


// Home - All posts
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});

// New post form
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs",{posts});
})

// Create new post
app.post("/posts", (req, res) => {
  const { title, username, content } = req.body;
  posts.push({
    id: uuidv4(),
    title,
    username,
    content
  });
  res.redirect("/posts");
});

// Edit post form
app.get("/posts/:id/edit", (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  res.render("edit.ejs", { post });
});

// Update post
app.patch("/posts/:id", (req, res) => {
  const { id } = req.params;
  const { title, username, content } = req.body;
  const post = posts.find(p => p.id === id);
  post.title = title;
  post.username = username;
  post.content = content;
  res.redirect("/posts");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter(p => p.id !== id);
  res.redirect("/posts");
});

// Root route
app.get("/", (req, res) => {
  res.redirect("/posts");
});

