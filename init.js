const mongoose = require('mongoose');
const Chat = require('./models/chat.js');


main().then(() =>{
 console.log('Connected to MongoDB');
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017fakewhatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

let allchats = [
    {
    from: "gopi",
    to: "nehal",
    message: "Hello, whats going on !",
    createdAt: new Date()
    },

    {
    from: "tanu",
    to: "niraj",
    message: "Hello, i am a teacher and a student!",
    createdAt: new Date()
    },

        {
    from: "akash",
    to: "shivam",
    message: "i am very busy and tired today!",
    createdAt: new Date()
    },

{
    from: "anshika",
    to: "vivek",
    message: "Hello, i wanted to go on a trip!",
    createdAt: new Date()
    },
]

Chat.insertMany(allchats);




