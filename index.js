const express = require('express');
const app = express();
const port = 3001;
const path = require('path');
app.set("views", path.join(__dirname, 'views'));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
const mongoose = require('mongoose');
const Chat = require('./models/chat.js');
// const methodOverride = require('method-override');
// app.use(methodOverride('_method'));
const ExpressError = require('./ExpressError');


main().then(() =>{
 console.log('Connected to MongoDB');
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

let chat1 = new Chat({
  from: "priyanka",
  to: "neha",
  message: "Hello, send me your exam sheets!",
  createdAt: new Date()
});

chat1.save().then((res) => {
    console.log(res);
});

app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.get("/chats",  async (req, res) => {
  try{
     let chats = await Chat.find();
  console.log(chats);
  res.render("index.ejs", { chats: chats });
  } catch(err){
    next(err);
  }
});

app.get("/chats/new", (req, res) => {
  new ExpressError("404, chat not found" );
  res.render("new.ejs");
});

app.post("/chats", (req, res) => {
  let { from, to, message } = req.body;
  let chat = new Chat({ 
    from: from, to: to, message: message, createdAt: new Date() 
  });
  chat.save().then(res => {
    console.log("chat saved");
     })
     .catch(err => { console.log(err); });
    res.redirect("/chats");
 
});

app.get("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  if (!chat) {
   next(new ExpressError("404, chat not found" ));
  }
  res.render("show.ejs", { chat: chat });
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use((err, req, res, next) => {
  let { status = 500, message = "Something went wrong" } = err;
  res.send(status).send(message);
});

// rest 3 videos of this are based on quora's context like edit update delete etc